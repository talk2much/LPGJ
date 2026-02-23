#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function templateReplace(content, vars) {
  let result = content;
  for (const [key, value] of Object.entries(vars)) {
    const regex = new RegExp(`{{${key}}}`, 'g');
    result = result.replace(regex, value);
  }
  return result;
}

function copyRecursive(src, dest, vars) {
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    fs.readdirSync(src).forEach(child => {
      copyRecursive(path.join(src, child), path.join(dest, child), vars);
    });
  } else {
    let content = fs.readFileSync(src, 'utf8');
    const finalDest = dest.endsWith('.tmpl') ? dest.slice(0, -5) : dest;
    content = templateReplace(content, vars);
    fs.writeFileSync(finalDest, content);
  }
}

const TEMPLATES_DIR = path.join(__dirname, '../resources/templates');
const DOCS_TEMPLATES_DIR = path.join(__dirname, '../resources/docs-templates');

function init(projectName) {
  const targetDir = path.resolve(process.cwd(), projectName);
  if (fs.existsSync(targetDir)) {
    console.error(`❌ Error: Directory ${projectName} already exists.`);
    process.exit(1);
  }

  console.log(`🚀 Initializing Monorepo: ${projectName}...`);
  copyRecursive(path.join(TEMPLATES_DIR, 'base'), targetDir, { PROJECT_NAME: projectName });

  // Create folders
  ['apps', 'packages'].forEach(d => {
    const p = path.join(targetDir, d);
    if (!fs.existsSync(p)) fs.mkdirSync(p);
  });

  try {
    execSync('git init', { cwd: targetDir });
    fs.writeFileSync(path.join(targetDir, '.gitignore'), 'node_modules\n.turbo\ndist\n.env\n');
  } catch (e) { }

  // Initialize docs
  console.log('\n📚 Initializing documentation structure...');
  initDocs(projectName, targetDir);

  console.log(`\n✅ Monorepo initialized. Now run 'mmw-init add <type> <name>' inside the directory.`);
}


function add(type, name) {
  const workspaceDir = process.cwd();
  if (!fs.existsSync(path.join(workspaceDir, 'pnpm-workspace.yaml'))) {
    console.error('❌ Error: Please run this command in a pnpm workspace root.');
    process.exit(1);
  }

  let src, dest;
  const projectPackage = JSON.parse(fs.readFileSync(path.join(workspaceDir, 'package.json'), 'utf8'));
  const projectName = projectPackage.name;

  if (type === 'web' || type === 'miniapp' || type === 'server') {
    src = path.join(TEMPLATES_DIR, 'app', type);
    dest = path.join(workspaceDir, 'apps', name);
  } else {
    src = path.join(TEMPLATES_DIR, 'pkg', type);
    dest = path.join(workspaceDir, 'packages', name);
  }

  if (!fs.existsSync(src)) {
    console.error(`❌ Error: Template ${type} not found at ${src}`);
    process.exit(1);
  }

  if (fs.existsSync(dest)) {
    console.error(`❌ Error: Destination ${dest} already exists.`);
    process.exit(1);
  }

  console.log(`📦 Adding ${type}: ${name}...`);
  copyRecursive(src, dest, {
    PROJECT_NAME: projectName,
    APP_NAME: name,
    VERSION: '0.1.0'
  });

  console.log(`✅ ${type} ${name} added successfully.`);
}

function initDocs(projectName, targetDir) {
  const docsDir = path.join(targetDir || process.cwd(), 'docs');

  // Check if docs directory already exists
  if (fs.existsSync(docsDir)) {
    console.log('⚠️  Warning: docs/ directory already exists. Skipping documentation initialization.');
    return;
  }

  // Create 11 top-level directories
  const directories = [
    '0-product-design/capabilities',  // 能力模型 (长期)
    '0-product-design/flows',         // 业务流程
    '0-product-design/versions/v1',   // 首个迭代版本
    '1-strategic-design',
    '2-domain-model',
    '3-technical-architecture',
    '4-api-contracts',
    '5-implementation/backend',
    '5-implementation/web',
    '5-implementation/miniapp',
    '5-implementation/shared',
    '6-testing',
    '7-deployment',
    '8-operations/sop',
    '9-appendix',
    '10-project-management/issues',   // 问题清单/客诉记录
  ];

  directories.forEach(dir => {
    const fullPath = path.join(docsDir, dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }
  });

  // Template variables
  const currentDate = new Date().toISOString().split('T')[0];
  const vars = {
    PROJECT_NAME: projectName || 'Project',
    DATE: currentDate,
  };

  // Copy template files
  const templates = [
    { src: 'docs-readme.md', dest: 'README.md' },
    { src: 'tech-stack.md', dest: '3-technical-architecture/2-tech-stack.md' },
    { src: 'backend-readme.md', dest: '5-implementation/backend/README.md' },
    { src: 'web-readme.md', dest: '5-implementation/web/README.md' },
    { src: 'miniapp-readme.md', dest: '5-implementation/miniapp/README.md' },
    { src: 'testing-strategy.md', dest: '6-testing/1-testing-strategy.md' },
    { src: 'unit-testing.md', dest: '6-testing/2-unit-testing.md' },
  ];

  templates.forEach(({ src, dest }) => {
    const srcPath = path.join(DOCS_TEMPLATES_DIR, src);
    const destPath = path.join(docsDir, dest);

    if (fs.existsSync(srcPath)) {
      let content = fs.readFileSync(srcPath, 'utf8');
      content = templateReplace(content, vars);

      // Ensure parent directory exists
      const destDir = path.dirname(destPath);
      if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true });
      }

      fs.writeFileSync(destPath, content);
      console.log(`  ✓ Created ${dest}`);
    } else {
      console.log(`  ⚠️  Template ${src} not found`);
    }
  });

  // Create directory README files
  createDirectoryReadmes(docsDir);

  console.log('✅ Documentation structure initialized!');
}

function createDirectoryReadmes(docsDir) {
  const directoryReadmes = {
    '0-product-design': {
      title: '产品设计层',
      audience: '产品经理、设计师、业务人员',
      description: '本目录包含产品设计相关的所有文档。采用 Capabilities + Flows + Versions 三维架构：\n- capabilities/: 长期业务规则与能力模型\n- flows/: 用户交互与业务流图\n- v1/: 当前迭代版本的详细功能设计',
    },
    '1-strategic-design': {
      title: '战略设计层',
      audience: '架构师、技术 Leader、产品经理',
      description: '本目录包含业务愿景、领域分析和上下文映射等战略设计文档。',
    },
    '2-domain-model': {
      title: '领域模型层',
      audience: '后端工程师、架构师',
      description: '本目录包含聚合根、实体、值对象和领域事件的定义。',
    },
    '3-technical-architecture': {
      title: '技术架构层',
      audience: '架构师、全栈工程师、Tech Lead',
      description: '本目录包含系统架构、技术选型和架构决策记录。',
    },
    '4-api-contracts': {
      title: 'API 契约层',
      audience: '前端工程师、后端工程师、测试工程师',
      description: '本目录包含 API 文档、事件契约和错误码规范。',
    },
    '5-implementation': {
      title: '实现层',
      audience: '前端工程师、后端工程师',
      description: '本目录包含后端、Web 和小程序的具体实现指南。',
    },
    '6-testing': {
      title: '测试层',
      audience: '测试工程师、全栈工程师',
      description: '本目录包含测试策略、单元测试、集成测试和 E2E 测试规范。',
    },
    '7-deployment': {
      title: '部署运维层',
      audience: 'DevOps 工程师、运维人员、Tech Lead',
      description: '本目录包含环境配置、CI/CD 流程、部署指南和监控告警文档。',
    },
    '8-operations': {
      title: '运营支撑层',
      audience: '运营人员、客服、后端工程师',
      description: '本目录包含运营支撑相关的文档。可根据项目需要创建 audit/（审计日志）、notification/（通知系统）、sop/（标准操作流程）等子目录。',
    },
    '9-appendix': {
      title: '附录',
      audience: '所有人',
      description: '本目录包含术语表、参考资料和常见问题。',
    },
    '10-project-management': {
      title: '项目管理层',
      audience: '项目经理、产品经理、Scrum Master',
      description: '本目录包含项目计划、Sprint 管理、任务跟踪和会议纪要。\n- issues/: 问题清单、Bug 跟踪及客户投诉记录',
    },
  };

  Object.entries(directoryReadmes).forEach(([dir, info]) => {
    const readmePath = path.join(docsDir, dir, 'README.md');
    const content = `# ${info.title}

> **目标受众**: ${info.audience}

${info.description}

---

*本目录尚未完善，请根据项目需要添加相关文档。*
`;

    // Only create if doesn't exist
    if (!fs.existsSync(readmePath)) {
      fs.writeFileSync(readmePath, content);
    }
  });
}


const [, , cmd, ...args] = process.argv;

switch (cmd) {
  case 'init':
    init(args[0] || 'my-mmw-project');
    break;
  case 'add':
    add(args[0], args[1]);
    break;
  case 'init-docs':
    initDocs(args[0] || path.basename(process.cwd()));
    break;
  default:
    console.log('Usage:');
    console.log('  mmw-init init <project-name>');
    console.log('  mmw-init add <web|miniapp|server|ui|utils> <name>');
    console.log('  mmw-init init-docs [project-name]  # Initialize docs in existing project');
    process.exit(1);
}

