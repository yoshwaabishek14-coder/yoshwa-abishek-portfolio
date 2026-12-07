import React, { useState, useEffect, useRef } from 'react';
import {
  Database,
  BarChart3,
  FileSpreadsheet,
  Code2,
  CheckCircle2,
  ExternalLink,
  Download,
  Mail,
  MapPin,
  GraduationCap,
  Award,
  Briefcase,
  FolderGit2,
  Layers,
  Menu,
  X,
  Settings,
  Upload,
  AlertCircle,
  Info,
  Table2,
  ArrowUpRight,
  ChevronRight,
  Terminal,
  Copy,
  Check,
  FileText,
  Sparkles,
  ShieldCheck,
  Phone,
  Globe,
  Cloud,
  Wrench,
  Activity,
} from 'lucide-react';

// Crisp inline brand SVG icons (compatible with all lucide-react versions)
const Github = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const Linkedin = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONFIGURATION (`DEFAULT_PORTFOLIO_CONFIG`)
 * ============================================================================
 * Strictly verified from Yoshwa Abishek Y's uploaded resume
 * (`Yoshwa_Abishek_Y_Data_Analyst.docx`).
 * Zero fabricated statistics, fake numbers, or placeholder dead links.
 */
const DEFAULT_PORTFOLIO_CONFIG = {
  personal: {
    fullName: 'Yoshwa Abishek Y',
    title: 'Data Analyst | Business Analyst',
    headlineBadge: 'Data Analyst | Business Analyst | SQL | Excel | Power BI | Python',
    targetRoles: [
      'Data Analyst',
      'Business Analyst',
      'Operations Analyst',
      'MIS Analyst',
      'Reporting Analyst',
    ],
    location: 'Bengaluru, Karnataka, India',
    phone: '+91 9341121367',
    phoneHref: 'tel:+919341121367',
    email: 'yoshwaabishek14@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/yoshwa-abishek-8ba7bb2ab',
    githubUrl: 'https://github.com/yoshwaabishek14-coder',
    university: 'Presidency University, Bengaluru',
    degree: 'Master of Computer Applications (MCA) — 2026',
    languages: ['English', 'Tamil', 'Kannada'],
    coreHighlights: [
      { label: 'Data Analysis', skillId: 'skill-data-analysis', color: '#16A6A1', icon: 'activity' },
      { label: 'SQL', skillId: 'skill-sql', color: '#2878B5', icon: 'database' },
      { label: 'Microsoft Excel', skillId: 'skill-excel', color: '#10B981', icon: 'spreadsheet' },
      { label: 'Power BI', skillId: 'skill-power-bi', color: '#F4A340', icon: 'chart' },
      { label: 'Python', skillId: 'skill-python', color: '#38BDF8', icon: 'code' },
    ],
    // Place your PDF resume inside `/public/Yoshwa_Abishek_Y_Data_Analyst.pdf`
    // or attach it live via the "Customize & Deploy" drawer.
    resumeUrl: '/Yoshwa_Abishek_Y_Data_Analyst.pdf',
    resumeFileName: 'Yoshwa_Abishek_Y_Data_Analyst.pdf',
  },

  about: {
    summary:
      'MCA graduate with internship experience in Cloud Computing and Web Development, with a strong foundation in SQL, Microsoft Excel, Power BI, Python and data analysis. Experienced in analysing execution time, response time, resource utilization and application data through academic and internship projects. Skilled in data validation, reporting and identifying trends from data. Seeking entry-level opportunities in Data Analysis, Business Analysis and Operations Analytics.',
    objective:
      'Seeking entry-level opportunities in Data Analysis, Business Analysis, Operations Analytics, MIS Reporting, and Reporting Analytics where structured querying, data validation, and interactive KPI reporting drive clear operational decisions.',
    interests: [
      'Data Analysis, Validation & Trend Identification',
      'Relational Database Querying (SQL & MySQL)',
      'KPI Monitoring & Executive Power BI Reporting',
      'Process Analysis & Root Cause Investigation',
    ],
  },

  skills: [
    {
      id: 'skill-data-analysis',
      category: 'Data Analysis',
      coreFocus: true,
      icon: 'activity',
      accent: '#16A6A1',
      items: ['Data Analysis', 'Data Validation', 'Trend Analysis', 'KPI Analysis', 'Reporting'],
    },
    {
      id: 'skill-sql',
      category: 'SQL & Databases',
      coreFocus: true,
      icon: 'database',
      accent: '#2878B5',
      items: ['SQL', 'MySQL'],
    },
    {
      id: 'skill-excel',
      category: 'Microsoft Excel',
      coreFocus: true,
      icon: 'spreadsheet',
      accent: '#10B981',
      items: ['Pivot Tables', 'Data Cleaning', 'Data Filtering', 'Charts', 'Basic Functions'],
    },
    {
      id: 'skill-power-bi',
      category: 'Power BI',
      coreFocus: true,
      icon: 'chart',
      accent: '#F4A340',
      items: ['Power BI', 'KPI Cards', 'Trend & Regional Visualizations'],
    },
    {
      id: 'skill-python',
      category: 'Python',
      coreFocus: true,
      icon: 'code',
      accent: '#38BDF8',
      items: ['Python', 'Pandas', 'Data Preprocessing', 'Data Validation'],
    },
    {
      id: 'skill-analytics',
      category: 'Analytics & Problem Solving',
      coreFocus: false,
      icon: 'layers',
      accent: '#2878B5',
      items: ['Problem Solving', 'Root Cause Analysis', 'Process Analysis'],
    },
    {
      id: 'skill-cloud-tools',
      category: 'Cloud, Tools & Languages',
      coreFocus: false,
      icon: 'cloud',
      accent: '#16A6A1',
      items: [
        'Cloud Computing Fundamentals',
        'Oracle Cloud Infrastructure (OCI)',
        'GitHub',
        'VS Code',
      ],
    },
  ],

  bharatCart: {
    title: 'BharatCart – E-Commerce Data Analytics',
    subtitle: 'End-to-End Relational Data Modeling, Cleaning & Power BI KPI Reporting',
    technologies: ['Python', 'Power BI', 'MySQL', 'SQL', 'Pandas', 'Excel'],
    overview:
      'Developed an end-to-end e-commerce analytics project using MySQL, SQL, Python and Pandas to analyze sales, revenue, customer behavior, product performance and delivery operations across nine interconnected datasets. Designed an interactive Power BI dashboard featuring seven KPIs and visualizations to monitor revenue trends, product categories, regional performance and delivery efficiency.',
    // Defaults to your verified GitHub profile; update in Customize drawer once specific repo URL is ready
    repoUrl: 'https://github.com/yoshwaabishek14-coder',
    liveDashboardUrl: '',
    screenshots: [
      {
        id: 'exec-overview',
        caption: 'Executive Revenue, Orders & KPI Summary (Power BI)',
        imageUrl: 'public/screenshots/Screenshot 2026-12-02 211014.png',
      },
      {
        id: 'regional-delivery',
        caption: 'Category Profitability, State-Wise Revenue & Delivery Efficiency (Power BI)',
        imageUrl: 'public/screenshots/Screenshot 2026-12-02 211231.png',
      },
    ],
    objectives: [
      'Revenue analysis',
      'Sales performance',
      'Customer analysis',
      'Product performance',
      'Profitability analysis',
      'State-wise performance',
      'Delivery performance',
      'Business KPI monitoring',
    ],
    databaseTables: [
      {
        name: 'Customers',
        role: 'Dimension',
        purpose: 'Customer master attributes, geographic/state segmentation, and cohort attribution.',
        relations: 'Referenced by Orders, Reviews',
      },
      {
        name: 'Marketing',
        role: 'Dimension / Campaign',
        purpose: 'Campaign source, channel attribution, and promotional acquisition tracking.',
        relations: 'Linked to Orders / Customer acquisition',
      },
      {
        name: 'Orders',
        role: 'Core Fact',
        purpose: 'Order header lifecycle timestamps, order status, customer mapping, and order-level totals.',
        relations: 'Links Customers → Order Items, Payments, Shipments, Returns',
      },
      {
        name: 'Order Items',
        role: 'Line-Item Fact',
        purpose: 'Granular product quantities, unit pricing, discounts, and line-level revenue/profit metrics.',
        relations: 'Links Orders ↔ Products',
      },
      {
        name: 'Payments',
        role: 'Transaction Fact',
        purpose: 'Payment mode breakdown, transaction settlement status, and realized revenue reconciliation.',
        relations: 'Linked to Orders',
      },
      {
        name: 'Products',
        role: 'Dimension',
        purpose: 'Product catalog hierarchy, category classification, cost price, and list price metadata.',
        relations: 'Referenced by Order Items, Reviews',
      },
      {
        name: 'Returns',
        role: 'Exception Fact',
        purpose: 'Returned order tracking, return reasons, and net vs. gross revenue adjustment.',
        relations: 'Linked to Orders / Order Items',
      },
      {
        name: 'Reviews',
        role: 'Feedback Fact',
        purpose: 'Customer satisfaction ratings and qualitative product/order review scores.',
        relations: 'Linked to Orders, Products, Customers',
      },
      {
        name: 'Shipments',
        role: 'Logistics Fact',
        purpose: 'Dispatch and delivery dates, carrier SLA tracking, and state-wise delivery day calculations.',
        relations: 'Linked to Orders',
      },
    ],
    dashboardKpis: [
      { name: 'Total Orders', type: 'KPI Card', objective: 'Sales performance' },
      { name: 'Total Revenue', type: 'KPI Card', objective: 'Revenue analysis' },
      { name: 'Total Customers', type: 'KPI Card', objective: 'Customer analysis' },
      { name: 'Average Order Value', type: 'KPI Card', objective: 'Revenue analysis' },
      { name: 'Delivered Revenue', type: 'KPI Card', objective: 'Revenue & Delivery' },
      { name: 'On-Time Delivery', type: 'KPI Card', objective: 'Delivery performance' },
      { name: 'Average Rating', type: 'KPI Card', objective: 'Customer & Product' },
    ],
    dashboardVisuals: [
      { name: 'Revenue by Category', visualType: 'Category Breakdown', objective: 'Product performance' },
      { name: 'Revenue by State', visualType: 'Regional / State View', objective: 'State-wise performance' },
      { name: 'Average Delivery Days by State', visualType: 'Delivery Efficiency', objective: 'Delivery performance' },
      { name: 'Top 10 Products by Revenue', visualType: 'Ranked Bar Chart', objective: 'Product performance' },
      { name: 'Profit by Category', visualType: 'Profitability Analysis', objective: 'Profitability analysis' },
      { name: 'Revenue Trends', visualType: 'Time-Series Trend', objective: 'Business KPI monitoring' },
    ],
  },

  otherProjects: [
    {
      id: 'cloud-task-scheduling',
      title: 'Energy and Latency-Aware Task Scheduling in Cloud Computing',
      domain: 'Cloud Performance & Resource Analytics (VTech Internship Project)',
      verifiedSummary:
        'Analysed execution time, response time, and energy consumption to evaluate task scheduling performance across cloud resource utilization scenarios. Performed data validation, compared results across scheduling scenarios, and used Python to implement and evaluate scheduling logic.',
      verifiedTech: ['Python', 'Cloud Computing', 'Data Validation', 'Performance Analysis'],
      repoUrl: 'https://github.com/yoshwaabishek14-coder',
    },
    {
      id: 'employee-stress-detection',
      title: 'Employee Stress Detection',
      domain: 'Machine Learning & Model Validation',
      verifiedSummary:
        'Performed data preprocessing and validated Machine Learning model outputs using multiple input scenarios. Verified prediction outputs for accuracy and built a Flask application to present predictions to users.',
      verifiedTech: ['Python', 'Flask', 'Machine Learning', 'Data Preprocessing'],
      repoUrl: 'https://github.com/yoshwaabishek14-coder',
    },
    {
      id: 'missing-persons-ai',
      title: 'AI-Enabled Missing Persons Identification System',
      domain: 'Artificial Intelligence & Computer Vision',
      verifiedSummary:
        'Validated image recognition outputs and tested computer vision workflows for automated identification.',
      verifiedTech: ['Python', 'OpenCV', 'Deep Learning'],
      repoUrl: 'https://github.com/yoshwaabishek14-coder/ai-missing-persons-identification',
    },
    {
      id: 'two-cloud-secure-db',
      title: 'Two Cloud Secure Database',
      domain: 'Cloud Security & Database Management',
      verifiedSummary:
        'Developed a secure cloud-based website with two-factor authentication and advanced owner permission controls.',
      verifiedTech: ['Python', 'Flask', 'MySQL'],
      repoUrl: 'https://github.com/yoshwaabishek14-coder',
    },
  ],

  internships: [
    {
      id: 'vtech-cloud',
      role: 'Cloud Computing Intern',
      organization: 'VTech Integrated Solutions',
      verifiedDates: 'February 2026 – May 2026',
      projectHighlight: 'Energy and Latency-Aware Task Scheduling in Cloud Computing',
      verifiedResponsibilities: [
        'Analysed execution time, response time and energy consumption to evaluate task scheduling performance.',
        'Analysed cloud resource utilization and task allocation efficiency across different scenarios.',
        'Performed data validation and compared results across scheduling scenarios.',
        'Investigated performance variations and identified factors affecting allocation efficiency; used Python to implement and evaluate scheduling logic.',
      ],
    },
    {
      id: 'vtech-web',
      role: 'Web Development Intern',
      organization: 'VTech Integrated Solutions',
      verifiedDates: 'March 2024 – April 2024',
      projectHighlight: '',
      verifiedResponsibilities: [
        'Assisted in developing secure web applications using Flask with user authentication and access control.',
        'Performed debugging and functional testing of application modules.',
        'Worked with secure database concepts, including two-factor authentication.',
      ],
    },
  ],

  education: [
    {
      id: 'mca',
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Presidency University, Bengaluru',
      year: '2026',
      level: 'Postgraduate Degree',
    },
    {
      id: 'bca',
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Baldwin Methodist College, Bengaluru',
      year: '2024',
      level: 'Undergraduate Degree',
    },
  ],

  certifications: [
    {
      id: 'ms-power-bi',
      title: 'Microsoft Power BI',
      issuer: 'Microsoft / Verified Certification',
      verifiedDate: '',
      credentialUrl: '',
    },
    {
      id: 'oci-ai-foundations',
      title: 'Oracle Cloud Infrastructure 2025 Certified – AI Foundations Associate',
      issuer: 'Oracle',
      verifiedDate: '2025',
      credentialUrl: '',
    },
    {
      id: 'oci-genai-pro',
      title: 'Oracle Cloud Infrastructure 2025 Certified – Generative AI Professional',
      issuer: 'Oracle',
      verifiedDate: '2025',
      credentialUrl: '',
    },
    {
      id: 'angularjs-glovish',
      title: 'AngularJS',
      issuer: 'Glovish Technologies',
      verifiedDate: '',
      credentialUrl: '',
    },
    {
      id: 'web-tech-pm',
      title: 'Internship in Web Technology and Project Management',
      issuer: 'Verified Program',
      verifiedDate: '',
      credentialUrl: '',
    },
  ],
};

// Deployment files included in the built-in Vercel Deployment Kit modal
const DEPLOYMENT_FILES = {
  packageJson: `{
  "name": "yoshwa-abishek-portfolio",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "lucide-react": "^0.460.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.15",
    "vite": "^6.0.1"
  }
}`,
  viteConfig: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/',
});`,
  readmeMd: `# Yoshwa Abishek Y — Data Analyst Portfolio

Recruiter-ready personal portfolio built with React, Vite, Tailwind CSS, and Lucide Icons.

## Live Deployment (Vercel — Zero Config)
1. Create a new Vite React app locally:
   \`\`\`bash
   npm create vite@latest yoshwa-abishek-portfolio -- --template react
   cd yoshwa-abishek-portfolio
   npm install lucide-react
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   \`\`\`
2. Replace \`src/App.jsx\` with the portfolio code, and place \`Yoshwa_Abishek_Y_Data_Analyst.pdf\` inside \`public/\`.
3. Push the folder to GitHub (\`https://github.com/yoshwaabishek14-coder/yoshwa-abishek-portfolio\`).
4. Import the repository on **vercel.com** and click **Deploy** to get \`https://yoshwa-abishek-portfolio.vercel.app/\`.
5. Any future \`git push\` automatically updates your live Vercel site in ~45 seconds.`,
};

export default function App() {
  // Load persisted config from localStorage if edited in browser, else use verified resume defaults
  const [config, setConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('yoshwa_da_portfolio_v2');
      return saved ? JSON.parse(saved) : DEFAULT_PORTFOLIO_CONFIG;
    } catch {
      return DEFAULT_PORTFOLIO_CONFIG;
    }
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedTable, setSelectedTable] = useState(DEFAULT_PORTFOLIO_CONFIG.bharatCart.databaseTables[2]);
  const [activeScreenshotIdx, setActiveScreenshotIdx] = useState(0);
  const [configDrawerOpen, setConfigDrawerOpen] = useState(false);
  const [deployModalOpen, setDeployModalOpen] = useState(false);
  const [noticeModal, setNoticeModal] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  const resumeUploadRef = useRef(null);
  const screenshotUploadRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('yoshwa_da_portfolio_v2', JSON.stringify(config));
    } catch {
      // Ignore storage quota errors if large images are uploaded
    }
  }, [config]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 3500);
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExternalAction = (url, label, configFieldHint) => {
    if (url && url.trim() !== '') {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setNoticeModal({
      title: `${label} — Optional Link`,
      description: `No unverified link was guessed for "${label}". You can add a direct credential or repository URL anytime in the Customize & Deploy drawer.`,
      fieldHint: configFieldHint,
    });
  };

  // Download attached Resume PDF/DOCX or prompt user to attach/configure their file
  const handleResumeDownload = () => {
    if (config.personal.resumeUrl && config.personal.resumeUrl.trim() !== '') {
      const link = document.createElement('a');
      link.href = config.personal.resumeUrl;
      link.download = config.personal.resumeFileName || 'Yoshwa_Abishek_Y_Data_Analyst.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast(`Downloading ${config.personal.resumeFileName}...`);
      return;
    }
    setNoticeModal({
      title: 'Attach Resume File for Instant Download',
      description:
        'Select your resume file (Yoshwa_Abishek_Y_Data_Analyst.docx or .pdf) below to enable one-click downloads in this session, or place it in your project’s /public folder before pushing to Vercel.',
      allowResumeUpload: true,
    });
  };

  const onResumeFileSelected = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    setConfig((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        resumeUrl: blobUrl,
        resumeFileName: file.name,
      },
    }));
    setNoticeModal(null);
    showToast(`Attached "${file.name}" — Download Resume button is now live!`);
  };

  const onScreenshotSelected = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setConfig((prev) => {
        const updatedShots = [...prev.bharatCart.screenshots];
        updatedShots[activeScreenshotIdx] = {
          ...updatedShots[activeScreenshotIdx],
          imageUrl: reader.result,
        };
        return {
          ...prev,
          bharatCart: {
            ...prev.bharatCart,
            screenshots: updatedShots,
          },
        };
      });
      showToast(`Attached Power BI screenshot: ${file.name}`);
    };
    reader.readAsDataURL(file);
  };

  const copyText = (key, text, label = 'Copied to clipboard') => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    showToast(label);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  const resetAllConfig = () => {
    localStorage.removeItem('yoshwa_da_portfolio_v2');
    setConfig(DEFAULT_PORTFOLIO_CONFIG);
    showToast('Reset to verified resume configuration');
  };

  const renderSkillIcon = (type, color) => {
    const props = { className: 'w-5 h-5', style: { color } };
    switch (type) {
      case 'database':
        return <Database {...props} />;
      case 'spreadsheet':
        return <FileSpreadsheet {...props} />;
      case 'chart':
        return <BarChart3 {...props} />;
      case 'code':
        return <Code2 {...props} />;
      case 'activity':
        return <Activity {...props} />;
      case 'cloud':
        return <Cloud {...props} />;
      default:
        return <Layers {...props} />;
    }
  };

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'bharatcart', label: 'BharatCart' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#101B32] font-sans antialiased selection:bg-[#16A6A1]/20 selection:text-[#101B32]">
      {/* Hidden File Inputs */}
      <input
        ref={resumeUploadRef}
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={onResumeFileSelected}
        className="hidden"
      />
      <input
        ref={screenshotUploadRef}
        type="file"
        accept="image/*"
        onChange={onScreenshotSelected}
        className="hidden"
      />

      {/* =====================================================================
          1. STICKY TOP NAVIGATION BAR
          ===================================================================== */}
      <header className="sticky top-0 z-40 bg-[#101B32]/95 backdrop-blur-md border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Monogram & Name */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#2878B5] to-[#16A6A1] flex items-center justify-center font-bold text-white text-sm tracking-wider shadow-md group-hover:scale-105 transition-transform">
              YA
            </div>
            <div>
              <span className="font-bold text-base sm:text-lg tracking-tight text-white block leading-none">
                {config.personal.fullName}
              </span>
              <span className="text-[11px] text-[#16A6A1] font-medium tracking-wide">
                {config.personal.title}
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-300">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="hover:text-[#16A6A1] transition-colors py-1"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={() => setConfigDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/15 text-slate-200 border border-white/10 transition-colors"
              title="Customize project links, attach resume or view Vercel deploy steps"
            >
              <Settings className="w-3.5 h-3.5 text-[#F4A340]" />
              <span>Customize</span>
            </button>

            <button
              onClick={handleResumeDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#16A6A1] hover:bg-[#138f8a] text-white shadow-sm transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#101B32] border-t border-white/10 px-4 pt-3 pb-5 space-y-2">
            <div className="grid grid-cols-2 gap-1.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-[#16A6A1]"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="pt-3 border-t border-white/10 flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleResumeDownload();
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#16A6A1] text-white"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setConfigDrawerOpen(true);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-medium bg-white/10 text-slate-200"
              >
                <Settings className="w-4 h-4 text-[#F4A340]" />
                <span>Customize</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          2. HERO SECTION (DEEP NAVY #101B32)
          ===================================================================== */}
      <section className="relative bg-[#101B32] text-white overflow-hidden border-b border-[#2878B5]/20">
        {/* Subtle Analytical Grid Background */}
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #2878B5 1px, transparent 1px), linear-gradient(to bottom, #2878B5 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#16A6A1]/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#2878B5]/20 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Identity Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2878B5]/20 border border-[#2878B5]/40 text-xs sm:text-sm font-medium text-[#7CC4FA]">
                <span className="w-2 h-2 rounded-full bg-[#16A6A1]" />
                <span>{config.personal.headlineBadge}</span>
              </div>

              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                  {config.personal.fullName}
                </h1>
                <p className="mt-3 text-lg sm:text-xl font-medium text-[#16A6A1]">
                  {config.personal.degree} — {config.personal.university}
                </p>
              </div>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                MCA graduate with internship experience in Cloud Computing and Web Development, with a strong foundation in{' '}
                <strong className="text-white font-semibold">Data Analysis</strong>,{' '}
                <strong className="text-white font-semibold">SQL</strong>,{' '}
                <strong className="text-white font-semibold">Microsoft Excel</strong>,{' '}
                <strong className="text-white font-semibold">Power BI</strong>, and{' '}
                <strong className="text-white font-semibold">Python</strong>. Experienced in analysing execution time, response time, resource utilization and application data through academic and internship projects. Skilled in data validation, reporting and identifying trends from data.
              </p>

              {/* Prominent Core Stack Highlight Bar (Data Analysis, SQL, Microsoft Excel, Power BI, Python) */}
              <div className="bg-[#16233E]/90 border border-[#2878B5]/40 rounded-2xl p-4 shadow-lg">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#16A6A1] font-semibold">
                    Core Analytical Stack — Click to Inspect
                  </span>
                  <span className="text-[11px] text-slate-400 hidden sm:inline">
                    5 Primary Competencies
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {(config.personal.coreHighlights || DEFAULT_PORTFOLIO_CONFIG.personal.coreHighlights).map(
                    (skill) => (
                      <button
                        key={skill.label}
                        onClick={() => scrollToSection(skill.skillId)}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#101B32] hover:bg-[#192A4D] text-white border transition-all hover:-translate-y-0.5 shadow-sm"
                        style={{ borderColor: `${skill.color}66` }}
                      >
                        {renderSkillIcon(skill.icon, skill.color)}
                        <span>{skill.label}</span>
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Target Role Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {config.personal.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="px-3 py-1 rounded-md text-xs font-medium bg-white/5 border border-white/10 text-slate-200"
                  >
                    {role}
                  </span>
                ))}
              </div>

              {/* Primary Hero CTAs */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  onClick={() => scrollToSection('bharatcart')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-[#16A6A1] hover:bg-[#138f8a] text-white shadow-lg shadow-[#16A6A1]/25 transition-all hover:-translate-y-0.5"
                >
                  <span>View My Projects</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  onClick={handleResumeDownload}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-white text-[#101B32] hover:bg-slate-100 shadow-lg transition-all hover:-translate-y-0.5"
                >
                  <Download className="w-4 h-4 text-[#2878B5]" />
                  <span>Download Resume</span>
                </button>

                <a
                  href={config.personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl font-medium text-sm bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 transition-colors"
                >
                  <Github className="w-4 h-4 text-[#F4A340]" />
                  <span>GitHub</span>
                </a>

                <a
                  href={config.personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl font-medium text-sm bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#7CC4FA]" />
                  <span>LinkedIn</span>
                </a>
              </div>

              {/* Quick Verified Contact Strip */}
              <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#F4A340]" />
                  {config.personal.location}
                </span>
                <a
                  href={`mailto:${config.personal.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#16A6A1]" />
                  {config.personal.email}
                </a>
                <a
                  href={config.personal.phoneHref}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#7CC4FA]" />
                  {config.personal.phone}
                </a>
              </div>
            </div>

            {/* Right Column: Analytical Stack & Featured Project Snapshot */}
            <div className="lg:col-span-5">
              <div className="bg-[#16233E]/90 border border-[#2878B5]/30 rounded-2xl p-6 shadow-2xl backdrop-blur-sm space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#16A6A1]">
                      Analytical Stack & Education
                    </span>
                    <h2 className="text-lg font-bold text-white mt-0.5">
                      Entry-Level Data & Business Analyst
                    </h2>
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-[#F4A340]/15 text-[#F4A340] border border-[#F4A340]/30">
                    MCA 2026
                  </span>
                </div>

                <div>
                  <div className="text-xs font-medium text-slate-400 mb-2">
                    Primary Data Stack (Highlighted)
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Data Analysis', 'SQL', 'Microsoft Excel', 'Power BI', 'Python'].map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs font-bold bg-[#101B32] text-white border border-[#16A6A1]/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-[#101B32]/80 border border-white/10 rounded-xl p-3.5 space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#7CC4FA]">
                    Education & Target Roles
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-white">
                    {config.personal.degree} — {config.personal.university}
                  </div>
                  <div className="text-xs text-slate-300">
                    {config.personal.targetRoles.join(' • ')}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="bg-[#101B32]/80 border border-white/10 rounded-xl p-3.5">
                    <div className="text-xs text-slate-400">Flagship Schema</div>
                    <div className="text-sm font-bold text-white mt-1">BharatCart (9 Tables)</div>
                    <div className="text-[11px] text-[#16A6A1] mt-0.5">MySQL, Python & Pandas</div>
                  </div>
                  <div className="bg-[#101B32]/80 border border-white/10 rounded-xl p-3.5">
                    <div className="text-xs text-slate-400">Power BI Dashboard</div>
                    <div className="text-sm font-bold text-white mt-1">7 KPIs & 6 Visuals</div>
                    <div className="text-[11px] text-[#F4A340] mt-0.5">Sales, Region & Delivery</div>
                  </div>
                </div>

                <button
                  onClick={() => scrollToSection('bharatcart')}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#2878B5]/25 hover:bg-[#2878B5]/35 border border-[#2878B5]/50 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Inspect BharatCart 9-Table Schema & Dashboard</span>
                  <ArrowUpRight className="w-4 h-4 text-[#16A6A1]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. ABOUT ME SECTION
          ===================================================================== */}
      <section id="about" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#16A6A1]">
                01 • Candidate Profile
              </span>
              <h2 className="mt-2 text-3xl font-bold text-[#101B32] tracking-tight">
                About Me
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                Combining Master of Computer Applications (MCA) training with hands-on Cloud Computing and Web Development internships to validate data, uncover operational trends, and build decision-ready reports.
              </p>
            </div>

            {/* Verified Languages Card */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2878B5] mb-3">
                <Globe className="w-4 h-4 text-[#16A6A1]" />
                <span>Languages Spoken</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {config.personal.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#F4F7FB] text-[#101B32] border border-slate-200"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#2878B5]">
                Career Objective
              </h3>
              <p className="mt-2 text-slate-700 text-sm sm:text-base leading-relaxed">
                {config.about.objective}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#2878B5] mb-3">
                Analytical Strengths & Focus Areas
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {config.about.interests.map((interest) => (
                  <div
                    key={interest}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F4F7FB] border border-slate-200/70"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#16A6A1] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium text-[#101B32]">{interest}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. TECHNICAL SKILLS SECTION
          ===================================================================== */}
      <section id="skills" className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#16A6A1]">
              02 • Analytical Toolkit
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#101B32] tracking-tight">
              Technical Skills
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">
              Verified tools, querying languages, spreadsheet techniques, and analytical methodologies from academic and internship work.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.skills.map((group) => (
              <div
                id={group.id}
                key={group.category}
                className={`scroll-mt-24 rounded-2xl p-6 transition-all ${
                  group.coreFocus
                    ? 'bg-white border-2 border-[#2878B5]/40 shadow-sm hover:border-[#16A6A1] hover:shadow-md'
                    : 'bg-[#F4F7FB] border border-slate-200/90 hover:border-[#2878B5]/50 hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F4F7FB] border border-slate-200 flex items-center justify-center shadow-2xs">
                      {renderSkillIcon(group.icon, group.accent)}
                    </div>
                    <h3 className="text-base font-bold text-[#101B32]">{group.category}</h3>
                  </div>
                  {group.coreFocus && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-[#16A6A1]/15 text-[#0F766E] border border-[#16A6A1]/30">
                      Core Focus
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border shadow-2xs ${
                        group.coreFocus
                          ? 'bg-[#F4F7FB] text-[#101B32] border-slate-200'
                          : 'bg-white text-[#101B32] border-slate-200'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. FEATURED PROJECT — BHARATCART (DEEP NAVY #101B32 SHOWCASE)
          ===================================================================== */}
      <section id="bharatcart" className="py-16 sm:py-24 bg-[#101B32] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4A340]/15 border border-[#F4A340]/35 text-xs font-semibold text-[#F4A340]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>03 • Flagship Data Analytics Project</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {config.bharatCart.title}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {config.bharatCart.overview}
              </p>

              {/* Verified Tech Stack Badges */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                {config.bharatCart.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-[#2878B5]/25 text-[#7CC4FA] border border-[#2878B5]/40"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Verified GitHub Repository Button */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={config.bharatCart.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#16A6A1] hover:bg-[#138f8a] text-white shadow-lg shadow-[#16A6A1]/20 transition-all"
              >
                <Github className="w-4 h-4" />
                <span>View on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {config.bharatCart.liveDashboardUrl && (
                <a
                  href={config.bharatCart.liveDashboardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/15 transition-colors"
                >
                  <BarChart3 className="w-4 h-4 text-[#F4A340]" />
                  <span>Live Power BI Report</span>
                </a>
              )}
            </div>
          </div>

          {/* 8 Verified Analysis Objectives */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#16A6A1] mb-4">
              Analytical Scope & Business Objectives (8 Core Areas)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {config.bharatCart.objectives.map((obj, idx) => (
                <div
                  key={obj}
                  className="bg-[#16233E] border border-white/10 rounded-xl px-4 py-3.5 flex items-center gap-3"
                >
                  <span className="w-6 h-6 rounded-md bg-[#2878B5]/30 text-[#7CC4FA] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-white">{obj}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive 9-Table Relational Database Architecture Explorer */}
          <div className="bg-[#16233E]/90 border border-[#2878B5]/30 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                  <Table2 className="w-5 h-5 text-[#16A6A1]" />
                  <span>Nine Interconnected Datasets (MySQL Relational Schema)</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Click any of the 9 tables below to inspect its analytical role and relational joins.
                </p>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#101B32] text-[#16A6A1] border border-[#16A6A1]/30 self-start">
                9 Normalized Tables
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Table Selector Grid */}
              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {config.bharatCart.databaseTables.map((tbl, index) => {
                  const active = selectedTable?.name === tbl.name;
                  return (
                    <button
                      key={tbl.name}
                      onClick={() => setSelectedTable(tbl)}
                      className={`text-left p-3.5 rounded-xl border transition-all ${
                        active
                          ? 'bg-[#2878B5] border-[#7CC4FA] text-white shadow-lg shadow-[#2878B5]/25'
                          : 'bg-[#101B32] border-white/10 text-slate-200 hover:border-[#2878B5]/60'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono opacity-80">
                        <span>TBL_0{index + 1}</span>
                        <span>{tbl.role.split(' ')[0]}</span>
                      </div>
                      <div className="font-bold text-sm mt-1 truncate">{tbl.name}</div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Table Details Card */}
              {selectedTable && (
                <div className="lg:col-span-5 bg-[#101B32] border border-[#16A6A1]/40 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#16A6A1]">
                      Schema Inspection
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-xs font-medium bg-white/10 text-slate-200">
                      {selectedTable.role}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white">{selectedTable.name}</h4>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {selectedTable.purpose}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/10">
                    <div className="text-xs font-semibold text-[#F4A340]">Relational Mapping</div>
                    <div className="text-xs font-mono text-slate-300 mt-1">
                      {selectedTable.relations}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Power BI Dashboard KPIs, Visuals & Screenshot Previewer */}
          <div className="bg-[#16233E]/90 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-[#F4A340]" />
                  <span>Power BI Dashboard KPIs & Visuals</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Exact seven KPIs and six analytical visualizations built in Power BI (zero synthetic numbers displayed).
                </p>
              </div>

              <button
                onClick={() => screenshotUploadRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/15 transition-colors self-start"
              >
                <Upload className="w-3.5 h-3.5 text-[#16A6A1]" />
                <span>Attach Actual Power BI Screenshot</span>
              </button>
            </div>

            {/* 7 Verified KPI Cards */}
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                Verified Executive KPI Cards (7 Metrics)
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {config.bharatCart.dashboardKpis.map((kpi) => (
                  <div
                    key={kpi.name}
                    className="bg-[#101B32] border border-white/10 rounded-xl p-3.5 flex flex-col justify-between"
                  >
                    <span className="text-[11px] font-medium text-[#16A6A1]">{kpi.objective}</span>
                    <div className="mt-2 text-xs sm:text-sm font-bold text-white leading-snug">
                      {kpi.name}
                    </div>
                    <div className="mt-2 pt-2 border-t border-white/5 text-[10px] font-mono text-slate-400">
                      Power BI KPI
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 6 Verified Dashboard Visuals */}
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                Verified Analytical Visualizations (6 Charts)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {config.bharatCart.dashboardVisuals.map((vis) => (
                  <div
                    key={vis.name}
                    className="bg-[#101B32]/80 border border-white/10 rounded-xl p-4 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-bold text-white">{vis.name}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{vis.objective}</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#2878B5]/20 text-[#7CC4FA] border border-[#2878B5]/30 shrink-0">
                      {vis.visualType}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard Screenshot Preview Frame */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {config.bharatCart.screenshots.map((shot, idx) => (
                    <button
                      key={shot.id}
                      onClick={() => setActiveScreenshotIdx(idx)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        activeScreenshotIdx === idx
                          ? 'bg-[#16A6A1] text-white'
                          : 'bg-[#101B32] text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      Dashboard View {idx + 1}
                    </button>
                  ))}
                </div>
                <span className="text-xs text-slate-400">
                  {config.bharatCart.screenshots[activeScreenshotIdx]?.caption}
                </span>
              </div>

              <div className="rounded-2xl border border-dashed border-[#2878B5]/50 bg-[#0B1324] overflow-hidden">
                {config.bharatCart.screenshots[activeScreenshotIdx]?.imageUrl ? (
                  <img
                    src={config.bharatCart.screenshots[activeScreenshotIdx].imageUrl}
                    alt={config.bharatCart.screenshots[activeScreenshotIdx].caption}
                    className="w-full max-h-[520px] object-contain mx-auto"
                  />
                ) : (
                  <div className="py-14 px-6 text-center max-w-xl mx-auto space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#2878B5]/20 border border-[#2878B5]/40 flex items-center justify-center mx-auto text-[#7CC4FA]">
                      <BarChart3 className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold text-white">
                      {config.bharatCart.screenshots[activeScreenshotIdx]?.caption}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      Attach your actual Power BI dashboard PNG/JPG screenshot here for live preview, or place your screenshot files in your project’s{' '}
                      <code className="text-[#16A6A1] font-mono">public/screenshots/</code> folder before deploying to Vercel.
                    </p>
                    <div className="pt-2">
                      <button
                        onClick={() => screenshotUploadRef.current?.click()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#2878B5] hover:bg-[#226699] text-white transition-colors"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Power BI Screenshot (.PNG / .JPG)</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. OTHER ACADEMIC & INTERNSHIP PROJECTS
          ===================================================================== */}
      <section id="projects" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#16A6A1]">
            04 • Additional Verified Projects
          </span>
          <h2 className="mt-2 text-3xl font-bold text-[#101B32] tracking-tight">
            Other Projects
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            Academic and internship engineering projects focused on performance validation, machine learning verification, computer vision, and secure databases.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {config.otherProjects.map((proj) => (
            <article
              key={proj.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-2xs hover:shadow-md hover:border-[#2878B5]/50 transition-all flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F4F7FB] text-[#2878B5] border border-slate-200">
                    {proj.domain}
                  </span>
                  <FolderGit2 className="w-5 h-5 text-[#16A6A1]" />
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#101B32] leading-snug">
                  {proj.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">{proj.verifiedSummary}</p>

                {proj.verifiedTech && proj.verifiedTech.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.verifiedTech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#101B32] text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <a
                  href={proj.repoUrl || config.personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2878B5] hover:text-[#101B32] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View on GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================================
          7. INTERNSHIP EXPERIENCE (EXACT RESUME DATES & RESPONSIBILITIES)
          ===================================================================== */}
      <section id="experience" className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#16A6A1]">
              05 • Industry Experience
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#101B32] tracking-tight">
              Internship Experience
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">
              Verified internships at VTech Integrated Solutions covering performance analysis, data validation, and secure web development.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {config.internships.map((intern) => (
              <div
                key={intern.id}
                className="bg-[#F4F7FB] rounded-2xl border border-slate-200/90 p-6 sm:p-7 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#101B32] text-[#16A6A1] flex items-center justify-center shrink-0">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#101B32]">{intern.role}</h3>
                        <p className="text-sm font-semibold text-[#2878B5]">{intern.organization}</p>
                      </div>
                    </div>

                    <span className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs font-mono font-semibold text-[#101B32]">
                      {intern.verifiedDates}
                    </span>
                  </div>

                  {intern.projectHighlight && (
                    <div className="px-3.5 py-2 rounded-xl bg-white border border-[#2878B5]/25 text-xs font-medium text-[#101B32]">
                      <span className="font-bold text-[#2878B5]">Project:</span> {intern.projectHighlight}
                    </div>
                  )}

                  <ul className="space-y-2.5 pt-1">
                    {intern.verifiedResponsibilities.map((item, i) => (
                      <li key={i} className="text-sm text-slate-700 flex items-start gap-2.5 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#16A6A1] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. CERTIFICATIONS & 9. EDUCATION
          ===================================================================== */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Certifications (7 cols) */}
          <div id="certifications" className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#16A6A1]">
                06 • Verified Credentials
              </span>
              <h2 className="mt-2 text-3xl font-bold text-[#101B32] tracking-tight">
                Certifications
              </h2>
            </div>

            <div className="space-y-3.5">
              {config.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#16A6A1]/10 border border-[#16A6A1]/30 text-[#16A6A1] flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-[#101B32]">{cert.title}</h3>
                      <p className="text-xs text-slate-600 mt-0.5">
                        <span className="font-semibold text-[#2878B5]">{cert.issuer}</span>
                        {cert.verifiedDate ? ` • ${cert.verifiedDate}` : ''}
                      </p>
                    </div>
                  </div>

                  {cert.credentialUrl ? (
                    <button
                      onClick={() =>
                        handleExternalAction(cert.credentialUrl, cert.title, 'certifications.credentialUrl')
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#F4F7FB] hover:bg-slate-200/70 text-[#101B32] shrink-0"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <span className="text-[11px] font-mono font-medium text-slate-400 shrink-0">
                      Verified
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Education (5 cols — Both MCA 2026 & BCA 2024) */}
          <div id="education" className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#16A6A1]">
                07 • Academic Qualifications
              </span>
              <h2 className="mt-2 text-3xl font-bold text-[#101B32] tracking-tight">
                Education
              </h2>
            </div>

            <div className="space-y-4">
              {config.education.map((edu, idx) => (
                <div
                  key={edu.id}
                  className={
                    idx === 0
                      ? 'bg-[#101B32] text-white rounded-2xl p-6 shadow-lg border border-[#2878B5]/30 space-y-3'
                      : 'bg-white text-[#101B32] rounded-2xl p-6 shadow-2xs border border-slate-200/90 space-y-3'
                  }
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={
                        idx === 0
                          ? 'w-10 h-10 rounded-xl bg-[#2878B5]/25 border border-[#2878B5]/40 text-[#16A6A1] flex items-center justify-center'
                          : 'w-10 h-10 rounded-xl bg-[#F4F7FB] border border-slate-200 text-[#2878B5] flex items-center justify-center'
                      }
                    >
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <span
                      className={
                        idx === 0
                          ? 'px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#F4A340]/20 text-[#F4A340]'
                          : 'px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#F4F7FB] text-[#2878B5]'
                      }
                    >
                      {edu.year}
                    </span>
                  </div>

                  <div>
                    <span
                      className={
                        idx === 0
                          ? 'text-[11px] font-mono uppercase tracking-wider text-[#16A6A1]'
                          : 'text-[11px] font-mono uppercase tracking-wider text-slate-400'
                      }
                    >
                      {edu.level}
                    </span>
                    <h3 className="text-lg font-bold mt-0.5">{edu.degree}</h3>
                    <p
                      className={
                        idx === 0 ? 'text-sm font-medium text-[#7CC4FA] mt-1' : 'text-sm font-medium text-slate-600 mt-1'
                      }
                    >
                      {edu.institution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. RECRUITER CONTACT & VERCEL DEPLOYMENT FOOTER
          ===================================================================== */}
      <footer id="contact" className="bg-[#101B32] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-white/10">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#16A6A1]">
                08 • Recruiter Contact
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Let’s Connect for Data & Business Analyst Roles
              </h2>
              <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                Open to entry-level <strong className="text-white">Data Analyst, Business Analyst, Operations Analyst, MIS Analyst,</strong> and <strong className="text-white">Reporting Analyst</strong> opportunities in Bengaluru or remote/hybrid teams.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              {/* Email Row with Direct Mailto + One-Click Copy */}
              <div className="flex items-stretch gap-2">
                <a
                  href={`mailto:${config.personal.email}`}
                  className="flex-1 px-5 py-3.5 rounded-xl bg-[#16A6A1] hover:bg-[#138f8a] text-white font-semibold text-sm flex items-center justify-between transition-colors"
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Mail className="w-4 h-4 shrink-0" />
                    <span className="truncate">{config.personal.email}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
                <button
                  onClick={() => copyText('email', config.personal.email, 'Email copied to clipboard!')}
                  className="px-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-slate-200 flex items-center justify-center"
                  title="Copy email address"
                >
                  {copiedKey === 'email' ? <Check className="w-4 h-4 text-[#16A6A1]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone Button */}
              <a
                href={config.personal.phoneHref}
                className="w-full px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-sm flex items-center justify-between transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#16A6A1]" />
                  <span>{config.personal.phone}</span>
                </span>
                <span className="text-xs text-slate-400">Call / WhatsApp</span>
              </a>

              {/* LinkedIn & GitHub Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={config.personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3.5 rounded-xl bg-[#2878B5]/25 hover:bg-[#2878B5]/35 border border-[#2878B5]/50 text-white font-semibold text-sm flex items-center justify-between transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-[#7CC4FA]" />
                    <span>LinkedIn</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-300" />
                </a>

                <a
                  href={config.personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm flex items-center justify-between transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-[#F4A340]" />
                    <span>GitHub</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-300" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar with Vercel Deployment Kit Trigger */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              © {new Date().getFullYear()} {config.personal.fullName} • {config.personal.location}
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => setConfigDrawerOpen(true)}
                className="text-slate-300 hover:text-[#16A6A1] underline underline-offset-4"
              >
                Customize Links & Resume
              </button>
              <button
                onClick={() => setDeployModalOpen(true)}
                className="inline-flex items-center gap-1.5 text-[#F4A340] hover:underline underline-offset-4 font-medium"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Vercel Deployment Kit & README</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          RESUME ATTACH / NOTICE MODAL
          ===================================================================== */}
      {noticeModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#F4A340]/15 text-[#F4A340] flex items-center justify-center">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-[#101B32]">{noticeModal.title}</h3>
              </div>
              <button
                onClick={() => setNoticeModal(null)}
                className="p-1 text-slate-400 hover:text-[#101B32]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{noticeModal.description}</p>

            {noticeModal.fieldHint && (
              <div className="px-3 py-2 rounded-lg bg-[#F4F7FB] border border-slate-200 font-mono text-xs text-[#2878B5]">
                Config Key: {noticeModal.fieldHint}
              </div>
            )}

            <div className="pt-2 flex flex-wrap justify-end gap-2.5">
              {noticeModal.allowResumeUpload && (
                <button
                  onClick={() => resumeUploadRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#16A6A1] hover:bg-[#138f8a] text-white"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Select Resume (.PDF / .DOCX)</span>
                </button>
              )}
              <button
                onClick={() => {
                  setNoticeModal(null);
                  setConfigDrawerOpen(true);
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#101B32] text-white hover:bg-[#1b2c4f]"
              >
                Open Customize Drawer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          CUSTOMIZE LINKS & RESUME DRAWER
          ===================================================================== */}
      {configDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex justify-end">
          <div className="bg-white w-full max-w-xl h-full flex flex-col shadow-2xl">
            <div className="px-6 py-4 bg-[#101B32] text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">Customize Portfolio Links & Assets</h3>
                <p className="text-xs text-slate-300">
                  Update specific project repository URLs, attach your resume file, or upload Power BI screenshots.
                </p>
              </div>
              <button
                onClick={() => setConfigDrawerOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 text-sm flex-1">
              {/* Contact & Links */}
              <div className="space-y-3">
                <h4 className="font-bold text-[#101B32] border-b pb-1.5">1. Contact & Profile Links</h4>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={config.personal.email}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        personal: { ...p.personal, email: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">LinkedIn Profile URL</label>
                  <input
                    type="url"
                    value={config.personal.linkedinUrl}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        personal: { ...p.personal, linkedinUrl: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">GitHub Profile URL</label>
                  <input
                    type="url"
                    value={config.personal.githubUrl}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        personal: { ...p.personal, githubUrl: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              {/* Resume File */}
              <div className="space-y-2">
                <h4 className="font-bold text-[#101B32] border-b pb-1.5">2. Resume File (.PDF or .DOCX)</h4>
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#F4F7FB] border border-slate-200">
                  <div className="flex items-center gap-2 text-xs">
                    <FileText className="w-4 h-4 text-[#2878B5]" />
                    <span className="font-medium">
                      {config.personal.resumeUrl
                        ? `Attached: ${config.personal.resumeFileName}`
                        : 'Attach your resume file for instant download'}
                    </span>
                  </div>
                  <button
                    onClick={() => resumeUploadRef.current?.click()}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#16A6A1] text-white"
                  >
                    Select File
                  </button>
                </div>
              </div>

              {/* Project Repository Links */}
              <div className="space-y-3">
                <h4 className="font-bold text-[#101B32] border-b pb-1.5">3. Project GitHub Repository Links</h4>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    BharatCart – E-Commerce Data Analytics Repo URL
                  </label>
                  <input
                    type="url"
                    value={config.bharatCart.repoUrl}
                    onChange={(e) =>
                      setConfig((p) => ({
                        ...p,
                        bharatCart: { ...p.bharatCart, repoUrl: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                {config.otherProjects.map((proj, idx) => (
                  <div key={proj.id}>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      {proj.title} — Repo URL
                    </label>
                    <input
                      type="url"
                      value={proj.repoUrl}
                      onChange={(e) => {
                        const next = [...config.otherProjects];
                        next[idx] = { ...next[idx], repoUrl: e.target.value };
                        setConfig((p) => ({ ...p, otherProjects: next }));
                      }}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F4F7FB] border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={resetAllConfig}
                className="text-xs text-slate-500 hover:text-rose-600 font-medium"
              >
                Reset to Resume Defaults
              </button>
              <button
                onClick={() => {
                  setConfigDrawerOpen(false);
                  showToast('Portfolio settings saved');
                }}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-[#101B32] text-white"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          VERCEL DEPLOYMENT & README MODAL
          ===================================================================== */}
      {deployModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-6 py-4 bg-[#101B32] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-[#16A6A1]" />
                <h3 className="font-bold text-base">Vercel Deployment Kit & README.md</h3>
              </div>
              <button
                onClick={() => setDeployModalOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 text-xs">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-sm text-[#101B32]">README.md (Setup & Vercel Steps)</span>
                  <button
                    onClick={() => copyText('readme', DEPLOYMENT_FILES.readmeMd)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F4F7FB] border border-slate-200 font-semibold text-[#2878B5]"
                  >
                    {copiedKey === 'readme' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'readme' ? 'Copied' : 'Copy README'}</span>
                  </button>
                </div>
                <pre className="p-4 rounded-xl bg-[#101B32] text-slate-200 font-mono overflow-x-auto leading-relaxed">
                  {DEPLOYMENT_FILES.readmeMd}
                </pre>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-sm text-[#101B32]">package.json</span>
                  <button
                    onClick={() => copyText('pkg', DEPLOYMENT_FILES.packageJson)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F4F7FB] border border-slate-200 font-semibold text-[#2878B5]"
                  >
                    {copiedKey === 'pkg' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'pkg' ? 'Copied' : 'Copy package.json'}</span>
                  </button>
                </div>
                <pre className="p-4 rounded-xl bg-[#101B32] text-slate-200 font-mono overflow-x-auto leading-relaxed">
                  {DEPLOYMENT_FILES.packageJson}
                </pre>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-sm text-[#101B32]">vite.config.js</span>
                  <button
                    onClick={() => copyText('vite', DEPLOYMENT_FILES.viteConfig)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F4F7FB] border border-slate-200 font-semibold text-[#2878B5]"
                  >
                    {copiedKey === 'vite' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'vite' ? 'Copied' : 'Copy vite.config.js'}</span>
                  </button>
                </div>
                <pre className="p-4 rounded-xl bg-[#101B32] text-slate-200 font-mono overflow-x-auto leading-relaxed">
                  {DEPLOYMENT_FILES.viteConfig}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Feedback Banner */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#101B32] text-white border border-[#16A6A1]/50 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm">
          <CheckCircle2 className="w-4 h-4 text-[#16A6A1] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
