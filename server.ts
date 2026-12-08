import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.resolve(__dirname, 'data.json');

// Initial seed data
const initialData: any = {
  users: [
    {
      id: 'usr_admin',
      name: 'Admin Principal',
      email: 'admin@siscomediaschool.com',
      password: 'admin123',
      role: 'admin',
      campus: 'Calicut',
      created_at: new Date().toISOString()
    },
    {
      id: 'SIS2026001',
      name: 'Rahul Kumar',
      email: 'student@siscomediaschool.com',
      password: 'student123',
      role: 'student',
      course_id: 'crs_1',
      campus: 'Calicut',
      phone: '+91 9876543210',
      dob: '2003-05-12',
      gender: 'Male',
      address: 'Mavoor Road, Calicut, Kerala',
      created_at: new Date().toISOString()
    },
    {
      id: 'SIS2026002',
      name: 'Fathima Nasrin',
      email: 'fathima@siscomediaschool.com',
      password: 'student123',
      role: 'student',
      course_id: 'crs_1',
      campus: 'Perinthalmanna',
      phone: '+91 9123456789',
      dob: '2004-08-20',
      gender: 'Female',
      address: 'Near Jubilee Hospital, Perinthalmanna',
      created_at: new Date().toISOString()
    }
  ],
  courses: [
    {
      id: 'crs_1',
      title: '8-Month Full Stack AI Digital Marketing & Multimedia Diploma',
      subtitle: 'Where Creativity Meets AI. Where Skills Become Careers.',
      category: 'Diploma',
      duration: '8 Months',
      campus: 'Calicut & Perinthalmanna',
      image: 'https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80&w=1200',
      description: 'Master AI filmmaking, advanced digital marketing, UI/UX, video editing, VFX, and 30+ cutting-edge AI tools through 100% practical studio training.',
      modules: [
        'Graphic Designing & Adobe Photoshop',
        'Adobe Illustrator & Brand Identity',
        'UI/UX Designing with Figma',
        'Professional Video Production & Camera Lighting',
        'Video Editing with Premiere Pro & DaVinci Resolve',
        'Visual Effects (VFX) & After Effects',
        'AI Filmmaking & AI Creative Production',
        '30+ AI Tools & Vibe Coding Mastery',
        'Full Stack Digital Marketing & SEO',
        'Meta Ads, Google Ads & Social Media Marketing',
        'Freelancing & Client Acquisition Capstone'
      ],
      price: '₹75,000',
      featured: true
    },
    {
      id: 'crs_2',
      title: 'Professional Certificate in AI & Digital Marketing',
      subtitle: 'Dominate modern online growth with AI workflows.',
      category: 'Certificate',
      duration: '3 Months',
      campus: 'Calicut & Perinthalmanna',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
      description: 'Intensive program covering SEO, Meta Ads, Google Ads, AI content creation, and analytics.',
      modules: ['Digital Marketing Fundamentals', 'Advanced SEO & Content Strategy', 'Meta & Google Ads Masterclass', 'AI Copywriting & Automation'],
      price: '₹35,000',
      featured: true
    },
    {
      id: 'crs_3',
      title: 'Professional Certificate in Video Production & Editing',
      subtitle: 'Cinematic storytelling powered by industry tools.',
      category: 'Certificate',
      duration: '4 Months',
      campus: 'Calicut & Perinthalmanna',
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200',
      description: 'Learn camera handling, lighting, Premiere Pro, After Effects, and DaVinci color grading.',
      modules: ['Camera Operations', 'Premiere Pro Editing', 'DaVinci Color Grading', 'Motion Graphics & After Effects'],
      price: '₹40,000',
      featured: true
    },
    {
      id: 'crs_4',
      title: 'Professional Certificate in Graphic Design & UI/UX',
      subtitle: 'Craft stunning visuals and intuitive digital products.',
      category: 'Certificate',
      duration: '3 Months',
      campus: 'Calicut & Perinthalmanna',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1200',
      description: 'Master Photoshop, Illustrator, and Figma for modern branding and product design.',
      modules: ['Photoshop Masterclass', 'Illustrator Vectors', 'Figma UI/UX & Prototyping', 'Design Systems'],
      price: '₹30,000',
      featured: false
    }
  ],
  materials: [
    {
      id: 'mat_1',
      title: 'Advanced AI Prompt Engineering Handbook 2026',
      description: 'Comprehensive guide to generating cinematic video, graphics, and marketing copy using cutting-edge AI models.',
      category: 'PDF Notes',
      course_id: 'crs_1',
      file_type: 'PDF',
      file_size: '14.2 MB',
      file_url: '#',
      upload_date: '2026-03-01',
      published: true
    },
    {
      id: 'mat_2',
      title: 'Adobe Premiere Pro & DaVinci Keyboard Shortcuts Master Sheet',
      description: 'Essential cheat sheet for professional video editors to speed up timeline workflow by 300%.',
      category: 'Course Materials',
      course_id: 'crs_1',
      file_type: 'PDF',
      file_size: '3.5 MB',
      file_url: '#',
      upload_date: '2026-03-05',
      published: true
    },
    {
      id: 'mat_3',
      title: 'Full Stack Digital Marketing Strategy Workbook',
      description: 'Step-by-step frameworks for planning funnels, executing ad campaigns, and SEO audits.',
      category: 'Marketing Resources',
      course_id: 'crs_1',
      file_type: 'PDF',
      file_size: '8.1 MB',
      file_url: '#',
      upload_date: '2026-03-10',
      published: true
    },
    {
      id: 'mat_4',
      title: 'UI/UX Wireframing Kit & Figma Component Library',
      description: 'Ready-to-use design system templates and UI components for mobile and web apps.',
      category: 'Design Resources',
      course_id: 'crs_1',
      file_type: 'FIGMA',
      file_size: '22.4 MB',
      file_url: '#',
      upload_date: '2026-03-12',
      published: true
    }
  ],
  textbooks: [
    {
      id: 'txt_1',
      title: 'The Art of Digital Media & AI Creativity',
      author: 'Sisco Media School Editorial Board',
      publisher: 'Sisco Publications',
      edition: '4th Edition (2026)',
      course_id: 'crs_1',
      file_url: '#',
      file_size: '45.0 MB',
      cover_image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'txt_2',
      title: 'Modern Performance Marketing & Growth Hacking',
      author: 'Sisco Faculty of Marketing',
      publisher: 'Sisco Publications',
      edition: '2nd Edition',
      course_id: 'crs_1',
      file_url: '#',
      file_size: '32.1 MB',
      cover_image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600'
    }
  ],
  exam_marks: [
    {
      id: 'exm_1',
      student_id: 'SIS2026001',
      subject: 'Graphic Design & Photoshop',
      exam_name: 'Mid-Term Practical Evaluation',
      marks_obtained: 92,
      max_marks: 100,
      percentage: 92,
      status: 'Passed',
      published_date: '2026-03-15'
    },
    {
      id: 'exm_2',
      student_id: 'SIS2026001',
      subject: 'Video Editing & Premiere Pro',
      exam_name: 'Cinematic Teaser Project',
      marks_obtained: 88,
      max_marks: 100,
      percentage: 88,
      status: 'Passed',
      published_date: '2026-03-20'
    },
    {
      id: 'exm_3',
      student_id: 'SIS2026002',
      subject: 'Graphic Design & Photoshop',
      exam_name: 'Mid-Term Practical Evaluation',
      marks_obtained: 95,
      max_marks: 100,
      percentage: 95,
      status: 'Passed',
      published_date: '2026-03-15'
    }
  ],
  viva_marks: [
    {
      id: 'viv_1',
      student_id: 'SIS2026001',
      module: 'AI Filmmaking & Creative Production',
      marks_obtained: 46,
      max_marks: 50,
      percentage: 92,
      status: 'Outstanding',
      published_date: '2026-03-22'
    },
    {
      id: 'viv_2',
      student_id: 'SIS2026002',
      module: 'UI/UX Design & Figma Prototyping',
      marks_obtained: 48,
      max_marks: 50,
      percentage: 96,
      status: 'Outstanding',
      published_date: '2026-03-22'
    }
  ],
  notifications: [
    {
      id: 'not_1',
      title: 'Mid-Term Examination Schedule Announced',
      category: 'Exam Announcements',
      content: 'The upcoming mid-term practical and theory examinations for all Calicut and Perinthalmanna campus batches will commence from next Monday.',
      target: 'All Students',
      date: '2026-03-01',
      published: true
    },
    {
      id: 'not_2',
      title: 'New AI Prompt Engineering Study Materials Uploaded',
      category: 'New Study Materials',
      content: 'Students can now download the 2026 AI Prompt Engineering Handbook from their Student Dashboard under Study Materials.',
      target: 'crs_1',
      date: '2026-03-05',
      published: true
    },
    {
      id: 'not_3',
      title: 'Guest Masterclass: Hollywood VFX Workflow with AI',
      category: 'Class Announcements',
      content: 'Join our exclusive live workshop this Friday at 3:00 PM with senior VFX supervisors.',
      target: 'All Students',
      date: '2026-03-08',
      published: true
    }
  ],
  projects: [
    {
      id: 'prj_1',
      title: 'Cyberpunk Cinematic Teaser (AI + After Effects)',
      student_name: 'Rahul Kumar',
      category: 'VFX',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
      description: 'A futuristic teaser created entirely using Midjourney textures, Runway AI video generation, and DaVinci Resolve color grading.'
    },
    {
      id: 'prj_2',
      title: 'EcoDrink Brand Identity & Packaging Design',
      student_name: 'Fathima Nasrin',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800',
      description: 'Complete brand identity, logo vectorization in Illustrator, and 3D mockups in Photoshop for an organic beverage startup.'
    },
    {
      id: 'prj_3',
      title: 'Fintech Mobile App UI/UX Redesign',
      student_name: 'Anshid Muhammed',
      category: 'UI/UX',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=800',
      description: 'Sleek, dark-mode financial dashboard designed in Figma with micro-interactions and accessibility compliance.'
    },
    {
      id: 'prj_4',
      title: 'AI Fashion Lookbook Generation',
      student_name: 'Sneha Mohan',
      category: 'AI Creations',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800',
      description: 'High-end commercial fashion photography simulated using Stable Diffusion and Stable Video Diffusion.'
    },
    {
      id: 'prj_5',
      title: 'Kerala Tourism Viral Reels Campaign',
      student_name: 'Midhun Raj',
      category: 'Video Editing',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=800',
      description: 'A 60-second vertical video montage edited in Premiere Pro with dynamic sound design and color grading.'
    },
    {
      id: 'prj_6',
      title: 'E-Commerce Performance Ad Creative Suite',
      student_name: 'Athira Nair',
      category: 'Graphic Design',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
      description: 'High-converting static and carousel ad banners designed for a D2C skincare brand.'
    }
  ],
  vlogs: [
    {
      id: 'vlg_1',
      title: 'How AI is Revolutionizing Video Editing & Filmmaking in 2026',
      slug: 'how-ai-is-revolutionizing-video-editing-2026',
      category: 'AI Tools',
      author: 'Sisco Editorial Team',
      date: '2026-03-02',
      reading_time: '5 min read',
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1000',
      excerpt: 'Discover how modern editors are blending traditional Premiere Pro timelines with generative AI tools to cut production time in half.',
      content: `Artificial intelligence is no longer just a futuristic concept; it is actively embedded in every frame of modern video production. At Sisco Media School, our students learn how to master both traditional non-linear editing and cutting-edge generative workflows.\n\nFrom automated audio cleanup in Adobe Audition to generative fill in Photoshop and AI-assisted rotoscoping in After Effects, the modern media professional must be adaptable. In this article, we explore the top 5 AI tools every video editor should know in 2026.`,
      meta_title: 'AI Video Editing Trends 2026 | Sisco Media School',
      meta_description: 'Explore how AI is transforming video editing, VFX, and filmmaking in 2026. Learn industry workflows at Sisco Media School Calicut & Perinthalmanna.'
    },
    {
      id: 'vlg_2',
      title: 'Top 10 Digital Marketing Skills High-Paying Companies Look For',
      slug: 'top-10-digital-marketing-skills-2026',
      category: 'Digital Marketing',
      author: 'Prof. Haris Sisco',
      date: '2026-03-06',
      reading_time: '7 min read',
      image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&q=80&w=1000',
      excerpt: 'Unlock the secrets of performance marketing, SEO automation, and data-driven customer acquisition.',
      content: `The digital marketing landscape in Kerala and across India has shifted dramatically. Companies are no longer looking for general social media posters; they want performance marketers who understand ROI, funnel architecture, and AI ad optimization.\n\nAt Sisco Media School, our Full Stack Digital Marketing diploma covers Google Ads, Meta Ads, programmatic buying, and advanced SEO strategies with live client projects.`,
      meta_title: 'Digital Marketing Skills in Demand 2026 | Sisco',
      meta_description: 'Master high-paying digital marketing skills with our industry-oriented training programs in Calicut and Perinthalmanna.'
    },
    {
      id: 'vlg_3',
      title: 'UI/UX Design Career Guide: From Beginner to Product Designer',
      slug: 'ui-ux-design-career-guide-2026',
      category: 'UI/UX',
      author: 'Sisco Design Lab',
      date: '2026-03-10',
      reading_time: '6 min read',
      image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=1000',
      excerpt: 'A comprehensive roadmap for mastering Figma, user research, wireframing, and building a killer UX portfolio.',
      content: `UI/UX design continues to be one of the most lucrative career paths for creative minds. Combining aesthetic sensibility with human-centered problem solving, product designers shape the digital experiences we use every day.\n\nLearn how our students build industry-standard portfolios using Figma, design systems, and rapid prototyping techniques.`,
      meta_title: 'UI/UX Career Roadmap 2026 | Sisco Media School',
      meta_description: 'Step-by-step career guide for aspiring UI/UX designers in Kerala. Learn Figma and product design.'
    }
  ],
  enquiries: [
    {
      id: 'enq_1',
      name: 'Muhammed Ali',
      email: 'muhammed@example.com',
      phone: '+91 9447123456',
      course: '8-Month Full Stack AI Digital Marketing & Multimedia Diploma',
      message: 'I want to know about the batch timings and fee payment installments at the Calicut campus.',
      date: '2026-03-05',
      status: 'New'
    }
  ],
  audit_logs: [
    {
      id: 'log_1',
      action: 'SYSTEM_INIT',
      details: 'Sisco Media School database initialized with default seed records.',
      timestamp: new Date().toISOString()
    }
  ]
};

// Load or initialize data file
function loadData(): any {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(content);
    }
  } catch (e) {
    console.error('Error reading data file:', e);
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
  return initialData;
}

function saveData(data: any) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  } catch (e) {
    console.error('Error writing data file:', e);
  }
}

let db: any = loadData();

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Routes
  app.post('/api/auth/login', (req: any, res: any) => {
    const { emailOrId, password } = req.body;
    const user = db.users.find((u: any) => (u.email.toLowerCase() === emailOrId.toLowerCase() || u.id === emailOrId) && u.password === password);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email/ID or password.' });
    }
    const { password: _, ...userWithoutPassword } = user;
    res.json({ success: true, user: userWithoutPassword });
  });

  app.post('/api/auth/register', (req: any, res: any) => {
    const { name, email, phone, dob, gender, address, course_id, campus, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email and password are required.' });
    }
    const existing = db.users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(400).json({ error: 'An account with this email already exists.' });
    }
    const count = db.users.filter((u: any) => u.role === 'student').length + 1;
    const studentId = `SIS2026${String(count).padStart(3, '0')}`;

    const newUser = {
      id: studentId,
      name,
      email,
      password,
      role: 'student',
      course_id: course_id || 'crs_1',
      campus: campus || 'Calicut',
      phone: phone || '',
      dob: dob || '',
      gender: gender || '',
      address: address || '',
      created_at: new Date().toISOString()
    };

    db.users.push(newUser);
    db.audit_logs.unshift({
      id: 'log_' + Date.now(),
      action: 'STUDENT_REGISTER',
      details: `New student registered: ${name} (${studentId})`,
      timestamp: new Date().toISOString()
    });
    saveData(db);

    const { password: _, ...userWithoutPassword } = newUser;
    res.json({ success: true, user: userWithoutPassword });
  });

  app.get('/api/courses', (req: any, res: any) => {
    res.json(db.courses);
  });

  app.post('/api/courses', (req: any, res: any) => {
    const newCourse = { id: 'crs_' + Date.now(), ...req.body };
    db.courses.push(newCourse);
    saveData(db);
    res.json({ success: true, course: newCourse });
  });

  app.put('/api/courses/:id', (req: any, res: any) => {
    const { id } = req.params;
    db.courses = db.courses.map((c: any) => c.id === id ? { ...c, ...req.body } : c);
    saveData(db);
    res.json({ success: true });
  });

  app.delete('/api/courses/:id', (req: any, res: any) => {
    const { id } = req.params;
    db.courses = db.courses.filter((c: any) => c.id !== id);
    saveData(db);
    res.json({ success: true });
  });

  app.get('/api/students', (req: any, res: any) => {
    const students = db.users.filter((u: any) => u.role === 'student').map(({ password: _, ...u }: any) => u);
    res.json(students);
  });

  app.put('/api/students/:id', (req: any, res: any) => {
    const { id } = req.params;
    db.users = db.users.map((u: any) => u.id === id ? { ...u, ...req.body } : u);
    saveData(db);
    res.json({ success: true });
  });

  app.get('/api/materials', (req: any, res: any) => {
    res.json(db.materials);
  });

  app.post('/api/materials', (req: any, res: any) => {
    const newMat = { id: 'mat_' + Date.now(), upload_date: new Date().toISOString().split('T')[0], published: true, ...req.body };
    db.materials.push(newMat);
    saveData(db);
    res.json({ success: true, material: newMat });
  });

  app.delete('/api/materials/:id', (req: any, res: any) => {
    const { id } = req.params;
    db.materials = db.materials.filter((m: any) => m.id !== id);
    saveData(db);
    res.json({ success: true });
  });

  app.get('/api/textbooks', (req: any, res: any) => {
    res.json(db.textbooks);
  });

  app.post('/api/textbooks', (req: any, res: any) => {
    const newTxt = { id: 'txt_' + Date.now(), ...req.body };
    db.textbooks.push(newTxt);
    saveData(db);
    res.json({ success: true, textbook: newTxt });
  });

  app.get('/api/exam-marks', (req: any, res: any) => {
    const { student_id } = req.query;
    if (student_id) {
      return res.json(db.exam_marks.filter((m: any) => m.student_id === student_id));
    }
    res.json(db.exam_marks);
  });

  app.post('/api/exam-marks', (req: any, res: any) => {
    const newMark = { id: 'exm_' + Date.now(), published_date: new Date().toISOString().split('T')[0], ...req.body };
    db.exam_marks.push(newMark);
    saveData(db);
    res.json({ success: true, mark: newMark });
  });

  app.get('/api/viva-marks', (req: any, res: any) => {
    const { student_id } = req.query;
    if (student_id) {
      return res.json(db.viva_marks.filter((m: any) => m.student_id === student_id));
    }
    res.json(db.viva_marks);
  });

  app.post('/api/viva-marks', (req: any, res: any) => {
    const newViva = { id: 'viv_' + Date.now(), published_date: new Date().toISOString().split('T')[0], ...req.body };
    db.viva_marks.push(newViva);
    saveData(db);
    res.json({ success: true, viva: newViva });
  });

  app.get('/api/notifications', (req: any, res: any) => {
    res.json(db.notifications);
  });

  app.post('/api/notifications', (req: any, res: any) => {
    const newNotif = { id: 'not_' + Date.now(), date: new Date().toISOString().split('T')[0], published: true, ...req.body };
    db.notifications.push(newNotif);
    saveData(db);
    res.json({ success: true, notification: newNotif });
  });

  app.delete('/api/notifications/:id', (req: any, res: any) => {
    const { id } = req.params;
    db.notifications = db.notifications.filter((n: any) => n.id !== id);
    saveData(db);
    res.json({ success: true });
  });

  app.get('/api/projects', (req: any, res: any) => {
    res.json(db.projects);
  });

  app.post('/api/projects', (req: any, res: any) => {
    const newPrj = { id: 'prj_' + Date.now(), ...req.body };
    db.projects.push(newPrj);
    saveData(db);
    res.json({ success: true, project: newPrj });
  });

  app.delete('/api/projects/:id', (req: any, res: any) => {
    const { id } = req.params;
    db.projects = db.projects.filter((p: any) => p.id !== id);
    saveData(db);
    res.json({ success: true });
  });

  app.get('/api/vlogs', (req: any, res: any) => {
    res.json(db.vlogs);
  });

  app.post('/api/vlogs', (req: any, res: any) => {
    const newVlg = { id: 'vlg_' + Date.now(), date: new Date().toISOString().split('T')[0], ...req.body };
    db.vlogs.push(newVlg);
    saveData(db);
    res.json({ success: true, vlog: newVlg });
  });

  app.delete('/api/vlogs/:id', (req: any, res: any) => {
    const { id } = req.params;
    db.vlogs = db.vlogs.filter((v: any) => v.id !== id);
    saveData(db);
    res.json({ success: true });
  });

  app.get('/api/enquiries', (req: any, res: any) => {
    res.json(db.enquiries);
  });

  app.post('/api/enquiries', (req: any, res: any) => {
    const newEnq = { id: 'enq_' + Date.now(), date: new Date().toISOString().split('T')[0], status: 'New', ...req.body };
    db.enquiries.push(newEnq);
    saveData(db);
    res.json({ success: true, enquiry: newEnq });
  });

  app.get('/api/stats', (req: any, res: any) => {
    res.json({
      total_students: db.users.filter((u: any) => u.role === 'student').length,
      active_courses: db.courses.length,
      uploaded_materials: db.materials.length + db.textbooks.length,
      published_vlogs: db.vlogs.length,
      pending_enquiries: db.enquiries.filter((e: any) => e.status === 'New').length
    });
  });

  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Sisco Media School server running on http://localhost:${port}`);
  });
}

startServer();
