document.addEventListener('DOMContentLoaded', function() {
    const works = {
        '1': {
            title: '春节营销活动H5',
            category: 'H5设计',
            year: '2024',
            client: '某知名品牌',
            image: 'assets/images/zpjc1.png',
            background: '春节是中华民族最重要的传统节日，也是品牌营销的黄金时期。客户希望通过一个富有节日氛围的H5活动页面，提升品牌曝光度，促进用户互动与转化。',
            concept: '以传统春节元素为基础，融入现代设计语言，打造兼具文化底蕴与时尚感的视觉体验。采用红色为主色调，搭配金色点缀，营造喜庆热烈的节日氛围。',
            highlights: [
                '渐变色彩过渡自然，视觉层次分明',
                '动态交互效果增强用户参与感',
                '响应式设计适配多种设备',
                '数据可视化展示活动成果'
            ],
            tech: [
                'HTML5 + CSS3 动画',
                'JavaScript 交互逻辑',
                '响应式布局适配',
                '性能优化与加载策略'
            ]
        },
        '2': {
            title: '电商APP界面设计',
            category: 'APP UI',
            year: '2024',
            client: '某电商平台',
            image: 'assets/images/zpjc2.png',
            background: '随着移动电商的快速发展，客户需要一款体验流畅、视觉精美的购物APP，以提升用户留存率和转化率。',
            concept: '采用极简设计风格，以清爽的白色为主色调，配合品牌蓝色点缀。注重信息层级和操作流程的优化，让用户能够快速找到所需商品。',
            highlights: [
                '简洁直观的导航设计',
                '个性化推荐算法集成',
                '流畅的动画过渡效果',
                '完善的商品展示体系'
            ],
            tech: [
                'Figma 设计系统',
                '组件化设计规范',
                'Design Token 管理',
                '原型交互演示'
            ]
        },
        '3': {
            title: '企业官网设计',
            category: '网站设计',
            year: '2023',
            client: '科技企业',
            image: 'assets/images/zpjc3.png',
            background: '客户是一家科技创新企业，需要一个能够展示其技术实力和企业形象的官方网站，目标受众包括投资者、合作伙伴和潜在客户。',
            concept: '采用深色科技感设计风格，突出企业的专业形象和技术实力。运用大留白和简洁的排版，让内容更加聚焦和易于阅读。',
            highlights: [
                '沉浸式首屏体验',
                '数据驱动的内容展示',
                '微交互动画提升体验',
                '完善的响应式适配'
            ],
            tech: [
                '现代CSS布局技术',
                'JavaScript 交互动效',
                'SEO 优化策略',
                '性能监控与优化'
            ]
        },
        '4': {
            title: '品牌动态海报',
            category: '动态视觉',
            year: '2024',
            client: '时尚品牌',
            image: 'assets/images/video1.png',
            video: 'assets/images/video1.mp4',
            background: '品牌动态海报是品牌传播的重要视觉载体，通过动态视觉效果吸引用户注意力，提升品牌在社交媒体平台的曝光度和传播力。本项目旨在为客户打造一系列具有时尚感和视觉冲击力的动态海报。',
            concept: '以品牌核心视觉元素为基础，融合当下流行的动态设计趋势。采用流体渐变色彩、粒子效果和流畅的动画过渡，打造具有强烈视觉吸引力的动态海报。整体风格年轻、时尚、充满活力，符合品牌目标受众的审美偏好。',
            highlights: [
                '流体渐变色彩搭配',
                '粒子动效增强视觉层次',
                '流畅的动画过渡效果',
                '适配多种社交媒体尺寸',
                '品牌元素的巧妙融合',
                '高清晰度输出保证'
            ],
            tech: [
                'After Effects 动效制作',
                '关键帧动画设计',
                '粒子系统应用',
                '色彩校正与调色',
                '多格式导出优化'
            ]
        },
        '5': {
            title: '品牌LOGO设计',
            category: '品牌IP',
            year: '2023',
            client: '初创品牌',
            image: 'assets/images/zpjc5.png',
            background: '客户是一家新兴科技初创公司，需要一个能够体现其创新精神和专业形象的品牌标志。',
            concept: '以字母为基础，结合行业特性进行创意变形。采用简洁的几何图形组合，传达科技感和现代感，同时保持标志的可识别性和扩展性。',
            highlights: [
                '简洁独特的造型',
                '良好的缩放适应性',
                '完整的色彩方案',
                '规范的应用延展'
            ],
            tech: [
                'Adobe Illustrator',
                '矢量图形设计',
                '品牌色彩规范',
                'LOGO 应用手册'
            ]
        },
        '6': {
            title: '数据可视化后台',
            category: 'B端设计',
            year: '2024',
            client: '企业客户',
            image: 'assets/images/zpjc6.png',
            background: '客户需要一个企业级数据管理平台，帮助管理人员实时监控业务数据，做出数据驱动的决策。',
            concept: '采用极简实用的设计风格，注重数据的清晰呈现和操作的高效性。运用卡片式布局和清晰的信息层级，让复杂数据变得易于理解。',
            highlights: [
                '直观的数据图表',
                '灵活的筛选功能',
                '实时数据更新',
                '多维度数据分析'
            ],
            tech: [
                'Figma 组件库',
                '数据可视化组件',
                '响应式布局',
                '设计系统搭建'
            ]
        }
    };

    const urlParams = new URLSearchParams(window.location.search);
    const workId = urlParams.get('id') || '1';
    const work = works[workId] || works['1'];

    document.getElementById('work-title').textContent = work.title;
    document.getElementById('work-category').textContent = work.category;
    document.getElementById('work-year').textContent = work.year;
    document.getElementById('work-client').textContent = work.client;
    document.getElementById('work-background').textContent = work.background;
    document.getElementById('work-concept').textContent = work.concept;

    const workImage = document.getElementById('work-image');
    const workVideo = document.getElementById('work-video');
    const videoSource = document.getElementById('video-source');

    if (work.video) {
        workImage.style.display = 'none';
        workVideo.style.display = 'block';
        videoSource.src = work.video;
        workVideo.load();
        
        workVideo.addEventListener('loadedmetadata', function() {
            workVideo.currentTime = 0;
        });
    } else {
        workImage.style.display = 'block';
        workVideo.style.display = 'none';
        workImage.src = work.image;
    }

    const highlightsList = document.getElementById('work-highlights');
    highlightsList.innerHTML = '';
    work.highlights.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        highlightsList.appendChild(li);
    });

    const techList = document.getElementById('work-tech');
    techList.innerHTML = '';
    work.tech.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        techList.appendChild(li);
    });

    document.title = `${work.title} - 高端设计师个人作品集`;
});