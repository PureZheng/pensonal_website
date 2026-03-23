// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 导航栏响应式处理
const navToggle = document.createElement('button');
navToggle.innerHTML = '☰';
navToggle.className = 'nav-toggle';
document.querySelector('nav').appendChild(navToggle);

const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 添加滚动动画
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// 观察所有部分
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    observer.observe(section);
});

// 联系表单处理
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // 模拟表单提交
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    console.log('表单提交:', { name, email, message });
    
    // 显示成功消息
    alert('消息已发送！我们会尽快与您联系。');
    this.reset();
});

// 滚动时导航栏样式变化
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(51, 51, 51, 0.9)';
    } else {
        header.style.backgroundColor = '#333';
    }
});

// 项目卡片点击功能
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close');

// 项目详细信息
const projectDetails = {
    project1: {
        title: 'AI 加持 AnyFabric 极简找数用数',
        content: `
            <p><strong>项目背景：</strong>在企业数字化运营进程中，传统数据中台以开发人员为导向，致使业务人员用数困难重重，如数据产品使用不便、分析依赖开发导致决策迟缓。同时，IT部门面临需求模糊、数据管理混乱的问题，人力成本居高不下且交付效率低下等问题。本项目借助 Al 赋能 AnyFabric 平台，构建面向业务人员的极简数据服务，通过自然语言交互降低用数门槛，实现数据查询分析的自主实时化，打通"业务需求-数据服务-决策落地"的高效链路。</p>
            <p><strong>方案设计：</strong></p>
            <ul>
                <li>1. 自动化知识网络构建：运用数据虚拟化引擎集成企业私域各类数据，采用"业务语义补全＋数据探测＋自动标注"的方式完成数据理解层的语义对齐，自动构建多维度的业务知识网络与数据应用网络，并配置定时任务实现图谱实体和关系的动态更新，从而支撑业务数据的智能化关联与实时复用。</li>
                <li>2. 大模型部署：鉴于业务需要强推理能力支撑关联分析，选择Loom+deepseek组合，对接AnyFabric Agent工具链落地。同时，采取隔离私域数据与公网链路、关闭上传接口等安全措施，并导入业务样例库微调模型。满足了业务决策推导需求，保障数据安全，强化模型对业务术语的理解精度。</li>
                <li>3. 知识库完善：针对领域词库、业务语义库、规则库和样例库进行多维度完善，录入业务同义词与自定义术语，补充业务解释和指标计算逻辑，启用校验规则，上传历史问数案例和数据应用模板。提升了业务数据的标准化与可复用性。</li>
                <li>4. 认知助手找数问数：找数功能配置向量存储和倒排索引，部署特定流程；问数功能接入相关工具，启用校验，配置输出模板，并进行业务场景问题测试。实现了数据查询的智能化与高效化。</li>
            </ul>
            <p><strong>成果产出：</strong>实现了自然语言交互的问答式找数（支持多轮对话、结果可解释）与自助式分析（自动生成图表、辅助总结报告），业务侧找数问数效率提升70%。在某行业销售业绩分析场景中，通过知识增强准确率达87.16%（测试数据：150w条数据、150个问题），有效提升了数据查询效率与分析精准度。</p>
        `
    },
    project2: {
        title: 'AI 赋能 AnyFabric 简化数据管理',
        content: `
            <p><strong>项目背景：</strong>在企业数字化运营进程中，传统数据中台面临着双重困境。业务层面，由于业务规则迭代迅速，导致数据口径和来源杂乱无章，极大地影响了数据的有效利用；IT层面，人工梳理数据资产不仅成本高昂，而且需求模糊，导致交付周期漫长。为解决这些问题，主导了以领域大模型与知识图谱赋能Data Fabric架构的项目，旨在实现业务语义补全、数据标准推荐以及自动分类分级，从而简化数据管理流程，提升数据整体质量。</p>
            <p><strong>方案设计：</strong></p>
            <ul>
                <li>1. 业务语义补全：此为自动化知识图谱构建的关键步骤。运用数据探测技术提取数据表结构与数据信息，将其输入领域大模型进行针对性语义分析，自动补全数据表及字段层面缺失的业务语义。为后续找数问数时的精准语义理解提供了坚实基础，使数据查询更加准确高效。</li>
                <li>2. 数据标准推荐：采用全流程方案，先从源头梳理业务架构（业务域、流程、模型）与数据架构，搭建包含国标、行标等的数据标准体系，再自动为业务表字段推荐相关数据标准，并支持用户自主选择是否采纳。确保了业务表内字段的标准化以及业务表之间字段的统一，保障了数据的可用性和可信度。</li>
                <li>3. 自动分类分级：先定义L1-L5分类分级模板与标签，借助数据探测和大模型技术（实体和属性搜索、推荐列表排序），快速对数据进行分类并打标签，最终生成分类分级全景视图。该设计实现了数据分类分级的自动化落地，有力支撑了合规检查与资产全景管理。</li>
            </ul>
            <p><strong>成果产出：</strong>项目取得了显著的可量化成果，实现了业务语义自动补全，人工标识成本降低了60%；数据标准推荐准确率达到90%；自动分类分级使数据分类效率提升80%，合规检查时效缩短50%。最终，将数据资产梳理周期从15天大幅压缩至3天，有效提升了数据管理的效率和质量。</p>
        `
    }
};

// 打开模态框
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function() {
        const projectId = this.getAttribute('data-project');
        const project = projectDetails[projectId];
        
        modalBody.innerHTML = `
            <h3>${project.title}</h3>
            ${project.content}
        `;
        
        modal.style.display = 'block';
    });
});

// 关闭模态框
closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
});

// 点击模态框外部关闭
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});