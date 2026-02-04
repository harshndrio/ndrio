// Get references to the modal elements
const modal = document.getElementById('mentorProfileModal');
const closeModalButton = modal.querySelector('.modal-close-button');

// Array of mentor data to populate modals dynamically
// This data will be used to fill the modal when a "View Profile" button is clicked.
const mentorsData = [
    {
        id: 'mentor1',  
        name: 'Dr. Anya Sharma',
        designation: 'Professor at IIT Delhi',
        expertise: 'AI & Machine Learning',
        imageUrl: 'https://i.postimg.cc/N0qMWdr8/Ananya-2.jpg',
        fullBio: 'Dr. Anya Sharma is a distinguished Professor at IIT Delhi, renowned for her pioneering work in Artificial Intelligence and Machine Learning. Her research focuses on developing ethical AI frameworks, advanced neural networks, and their applications in healthcare and sustainable energy. She has published numerous papers in top-tier conferences and journals, and actively mentors students in cutting-edge AI projects. Dr. Sharma is committed to fostering innovation and responsible technology development.',
        institution: 'Indian Institute of Technology Delhi',
        researchAreas: ['Ethical AI', 'Machine Learning Algorithms', 'Deep Learning', 'AI for Healthcare'],
        publications: ['"Ethical Considerations in AI Deployment" - Nature AI', '"Advanced Neural Network Architectures" - IEEE Transactions'],
        socials: { linkedin: '#', researchgate: '#', googlescholar: '#' }
    },
    {
        id: 'mentor2',
        name: 'Dr. Rohan Mehta',
        designation: 'Senior Researcher, Data Science',
        expertise: 'Big Data Analytics',
        imageUrl: 'https://i.postimg.cc/pTPddyCp/Rohan.jpg',
        fullBio: 'Dr. Rohan Mehta is a Senior Researcher specializing in Big Data Analytics and Predictive Modeling. His expertise lies in extracting actionable insights from large, complex datasets to drive strategic decisions in finance and technology. Dr. Mehta frequently collaborates with industry partners on high-impact projects and is passionate about teaching data science methodologies to aspiring professionals. His work has led to significant advancements in data interpretation and visualization.',
        institution: 'NDRIO Research Institute',
        researchAreas: ['Predictive Modeling', 'Data Visualization', 'Statistical Analysis', 'Time Series Forecasting'],
        publications: ['"Scalable Data Processing Techniques" - Journal of Data Science', '"Predictive Analytics in Financial Markets" - Quantitative Finance Review'],
        socials: { linkedin: '#', researchgate: '#', googlescholar: '#' }
    },
    {
        id: 'mentor3',
        name: 'Dr. Priya Singh',
        designation: 'Associate Professor, Robotics',
        expertise: 'Robotics & AI',
        imageUrl: 'https://i.postimg.cc/6Qr3wCdk/Priya-2.jpg',
        fullBio: 'Dr. Priya Singh is an Associate Professor focusing on advanced Robotics and Human-Robot Interaction. Her research group develops innovative robotic systems for hazardous environments, medical assistance, and collaborative manufacturing. She is a strong advocate for interdisciplinary research, blending engineering with cognitive science to create intuitive and effective robotic solutions. Dr. Singh actively participates in global robotics challenges and workshops.',
        institution: 'National Institute of Robotics & Automation',
        researchAreas: ['Human-Robot Interaction', 'Autonomous Systems', 'Robotic Control', 'Swarm Robotics'],
        publications: ['"Collaborative Robotics in Manufacturing" - Robotics Journal', '"Ethical Implications of AI in Robotics" - AI & Society'],
        socials: { linkedin: '#', researchgate: '#', googlescholar: '#' }
    },
    {
        id: 'mentor4',
        name: 'Dr. Sameer Khan',
        designation: 'Research Fellow, Bioinformatics',
        expertise: 'Computational Biology',
        imageUrl: 'https://i.postimg.cc/Dfjz2vXw/Sameer.jpg',
        fullBio: 'Dr. Sameer Khan is a dedicated Research Fellow in Bioinformatics, passionate about leveraging computational approaches to understand complex biological systems. His work is crucial in developing new algorithms for genetic sequencing, protein structure prediction, and personalized medicine. He is a key contributor to several open-source bioinformatics projects and mentors aspiring computational biologists, guiding them through the challenges and opportunities in this rapidly evolving field.',
        institution: 'NDRIO Biomedical Research Center',
        researchAreas: ['Genomic Analysis', 'Proteomics', 'Drug Discovery', 'Personalized Medicine'],
        publications: ['"Algorithms for Large-Scale Genomic Data" - Bioinformatics', '"Computational Approaches to Protein Folding" - PLOS Computational Biology'],
        socials: { linkedin: '#', researchgate: '#', googlescholar: '#' }
    },
    {
        id: 'mentor5',
        name: 'Dr. Elena Petrova',
        designation: 'Visiting Scholar, Quantum Computing',
        expertise: 'Quantum Computing',
        imageUrl: 'https://i.postimg.cc/mkD2Qq04/Elena.jpg',
        fullBio: 'Dr. Elena Petrova is a Visiting Scholar with extensive expertise in Quantum Computing. Her research explores the development of novel quantum algorithms and their potential applications in areas like cryptography, materials science, and drug design. She is known for her ability to simplify complex quantum concepts, making them accessible to a wider audience, and inspiring the next generation of quantum researchers. Dr. Petrova actively participates in international quantum research collaborations.',
        institution: 'International Quantum Research Hub',
        researchAreas: ['Quantum Algorithms', 'Quantum Cryptography', 'Quantum Machine Learning', 'Quantum Simulations'],
        publications: ['"Foundations of Quantum Information Theory" - Quantum Journal', '"Practical Applications of Quantum Algorithms" - IEEE Quantum'],
        socials: { linkedin: '#', researchgate: '#', googlescholar: '#' }
    },
    {
        id: 'mentor6',
        name: 'Dr. Kanika Tanaka',
        designation: 'Professor of Material Science',
        expertise: 'Nanotechnology',
        imageUrl: 'https://i.postimg.cc/C1JxnYrJ/Kanika.jpg',
        fullBio: 'Dr. Kenji Tanaka is a distinguished Professor of Material Science, celebrated for his groundbreaking contributions to Nanotechnology and sustainable material development. His laboratory focuses on synthesizing novel nanomaterials with enhanced properties for applications in electronics, energy storage, and environmental remediation. Dr. Tanaka is committed to fostering a sustainable future through innovative material science and mentors numerous graduate students and postdoctoral researchers.',
        institution: 'Global Institute of Material Science',
        researchAreas: ['Nanomaterials', 'Sustainable Materials', 'Advanced Ceramics', 'Thin Film Technology'],
        publications: ['"Next-Generation Nanomaterials for Energy" - Advanced Materials', '"Sustainable Polymer Composites" - ACS Applied Materials & Interfaces'],
        socials: { linkedin: '#', researchgate: '#', googlescholar: '#' }
    }
];

// Function to open the modal and populate with mentor data
function openMentorModal(mentor) {
    document.getElementById('modal-mentor-img').src = mentor.imageUrl;
    document.getElementById('modal-mentor-img').alt = mentor.name;
    document.getElementById('modal-mentor-name').textContent = mentor.name;
    document.getElementById('modal-mentor-designation').textContent = mentor.designation;
    document.getElementById('modal-mentor-expertise').textContent = mentor.expertise;
    document.getElementById('modal-mentor-full-bio').textContent = mentor.fullBio;
    document.getElementById('modal-mentor-institution').textContent = mentor.institution;

    const researchAreasList = document.getElementById('modal-mentor-research-areas');
    researchAreasList.innerHTML = ''; // Clear previous list
    mentor.researchAreas.forEach(area => {
        const li = document.createElement('li');
        li.textContent = area;
        researchAreasList.appendChild(li);
    });

    const publicationsList = document.getElementById('modal-mentor-publications');
    publicationsList.innerHTML = ''; // Clear previous list
    mentor.publications.forEach(pub => {
        const li = document.createElement('li');
        li.textContent = pub;
        publicationsList.appendChild(li);
    });

    const socialsDiv = document.getElementById('modal-mentor-socials');
    // Update social links, ensure correct href or hide if not present
    // Reset display style for all social icons first
    socialsDiv.querySelector('a[aria-label="LinkedIn profile"]').style.display = '';
    socialsDiv.querySelector('a[aria-label="ResearchGate profile"]').style.display = '';
    socialsDiv.querySelector('a[aria-label="Google Scholar profile"]').style.display = '';

    if (mentor.socials.linkedin && mentor.socials.linkedin !== '#') {
        socialsDiv.querySelector('a[aria-label="LinkedIn profile"]').href = mentor.socials.linkedin;
    } else {
        socialsDiv.querySelector('a[aria-label="LinkedIn profile"]').style.display = 'none';
    }
    if (mentor.socials.researchgate && mentor.socials.researchgate !== '#') {
        socialsDiv.querySelector('a[aria-label="ResearchGate profile"]').href = mentor.socials.researchgate;
    } else {
        socialsDiv.querySelector('a[aria-label="ResearchGate profile"]').style.display = 'none';
    }
    if (mentor.socials.googlescholar && mentor.socials.googlescholar !== '#') {
        socialsDiv.querySelector('a[aria-label="Google Scholar profile"]').href = mentor.socials.googlescholar;
    } else {
        socialsDiv.querySelector('a[aria-label="Google Scholar profile"]').style.display = 'none';
    }

    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent scrolling body when modal is open
}

// Function to close the modal
function closeMentorModal() {
    modal.classList.remove('show');
    document.body.style.overflow = ''; // Restore body scrolling
}

// Event listeners for opening modal from mentor cards' buttons
document.querySelectorAll('[data-mentor-id] button').forEach(button => {
    button.addEventListener('click', (event) => {
        event.stopPropagation(); // Prevent card click from triggering as well
        const card = event.target.closest('[data-mentor-id]'); // Find the parent card
        const mentorId = card.getAttribute('data-mentor-id'); // Get the mentor ID
        const mentor = mentorsData.find(m => m.id === mentorId); // Find mentor data

        if (mentor) {
            openMentorModal(mentor); // Open modal with specific mentor data
        }
    });
});

// Event listener for closing modal when close button is clicked
closeModalButton.addEventListener('click', closeMentorModal);

// Event listener for closing modal when clicking outside the modal content (backdrop)
modal.addEventListener('click', (event) => {
    if (event.target === modal) { // Check if the click was directly on the backdrop
        closeMentorModal();
    }
});

// Event listener for closing modal when the Escape key is pressed
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('show')) {
        closeMentorModal();
    }
});
