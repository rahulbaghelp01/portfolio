// Sample project data - You can add/edit/remove projects here
const projectsData = [
    {
        title: "E-Commerce Dashboard",
        description: "A full-featured dashboard for e-commerce analytics with real-time data visualization and user management system.",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        liveLink: "#",
        codeLink: "#"
    },
    {
        title: "Weather Forecast App",
        description: "Real-time weather application with 7-day forecast, location detection, and beautiful UI animations.",
        imageUrl: "https://images.unsplash.com/photo-1592210454359-9043f067919b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        liveLink: "#",
        codeLink: "#"
    },
    {
        title: "Task Management System",
        description: "Collaborative task management tool with drag & drop functionality, user roles, and progress tracking.",
        imageUrl: "", // No image specified - will show placeholder
        liveLink: "#",
        codeLink: "#"
    },
    {
        title: "Social Media Dashboard",
        description: "Centralized dashboard for managing multiple social media accounts with analytics and scheduling features.",
        imageUrl: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        liveLink: "#",
        codeLink: "#"
    },
    {
        title: "Recipe Finder App",
        description: "Find recipes based on ingredients you have, with step-by-step cooking instructions and nutritional info.",
        imageUrl: "", // No image specified - will show placeholder
        liveLink: "#",
        codeLink: "#"
    },
    {
        title: "Portfolio Website",
        description: "Responsive portfolio website with dynamic project showcase, smooth animations, and contact form.",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        liveLink: "#",
        codeLink: "#"
    }
];

// DOM Elements
const projectsContainer = document.getElementById('projects-container');
const scrollTopBtn = document.getElementById('scrollTopBtn');

// Function to create project container
function createProjectContainer(project) {
    const projectDiv = document.createElement('div');
    projectDiv.className = 'project-container';
    
    const imageSection = document.createElement('div');
    imageSection.className = 'project-image';
    
    // Check if image is specified
    if (project.imageUrl) {
        const img = document.createElement('img');
        img.src = project.imageUrl;
        img.alt = project.title;
        imageSection.appendChild(img);
    } else {
        const noImageMsg = document.createElement('div');
        noImageMsg.className = 'no-image';
        noImageMsg.innerHTML = '<i class="fas fa-image" style="font-size: 2rem; margin-bottom: 10px;"></i><p>No image specified</p>';
        imageSection.appendChild(noImageMsg);
    }
    
    // Hover overlay
    const overlay = document.createElement('div');
    overlay.className = 'project-overlay';
    overlay.textContent = 'Click to see the project';
    imageSection.appendChild(overlay);
    
    // Project content
    const contentDiv = document.createElement('div');
    contentDiv.className = 'project-content';
    
    const title = document.createElement('h3');
    title.className = 'project-title';
    title.textContent = project.title;
    
    const description = document.createElement('p');
    description.className = 'project-description';
    description.textContent = project.description;
    
    const linksDiv = document.createElement('div');
    linksDiv.className = 'project-links';
    
    const codeLink = document.createElement('a');
    codeLink.href = project.codeLink;
    codeLink.className = 'project-link';
    codeLink.innerHTML = '<i class="fab fa-github"></i> View Code';
    codeLink.target = '_blank';
    
    linksDiv.appendChild(codeLink);
    
    contentDiv.appendChild(title);
    contentDiv.appendChild(description);
    contentDiv.appendChild(linksDiv);
    
    projectDiv.appendChild(imageSection);
    projectDiv.appendChild(contentDiv);
    
    // Add click event to the entire project container
    projectDiv.addEventListener('click', function(e) {
        // Only trigger if not clicking on the links
        if (!e.target.closest('.project-link')) {
            window.open(project.liveLink, '_blank');
        }
    });
    
    return projectDiv;
}

// Function to render all projects
function renderProjects() {
    projectsContainer.innerHTML = '';
    
    projectsData.forEach(project => {
        const projectElement = createProjectContainer(project);
        projectsContainer.appendChild(projectElement);
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

// Scroll to top functionality
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Add hover effects to all interactive elements
document.addEventListener('DOMContentLoaded', () => {
    // Initialize projects
    renderProjects();
    
    // Add keyboard navigation to project containers
    const projectContainers = document.querySelectorAll('.project-container');
    projectContainers.forEach(container => {
        container.setAttribute('tabindex', '0');
        
        container.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const link = container.querySelector('.project-link');
                if (link) link.click();
            }
        });
    });
    
    // Add hover effect to social icons
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add subtle animation to project containers on page load
    setTimeout(() => {
        const containers = document.querySelectorAll('.project-container');
        containers.forEach((container, index) => {
            container.style.opacity = '0';
            container.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                container.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                container.style.opacity = '1';
                container.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 300);
});

// Function to add a new project dynamically (you can call this from console or add a form later)
function addNewProject(title, description, imageUrl = '', liveLink = '#', codeLink = '#') {
    const newProject = {
        title,
        description,
        imageUrl,
        liveLink,
        codeLink
    };
    
    projectsData.push(newProject);
    renderProjects();
}

// Example of adding a new project (you can call this from browser console)
// addNewProject("New Project", "This is a new project added dynamically", "https://example.com/image.jpg");