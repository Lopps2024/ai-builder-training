// Smooth scroll to challenge section
function scrollToChallenge() {
    const challengeSection = document.getElementById('challenge');
    challengeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const signupForm = document.getElementById('signupForm');
    
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = new FormData(signupForm);
            const firstName = signupForm.querySelector('input[type="text"]').value;
            
            // Show success message
            const submitButton = signupForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = `Welcome, ${firstName}! 🚀`;
            submitButton.style.background = 'linear-gradient(135deg, #00FF88 0%, #00CC6A 100%)';
            
            // Reset form
            setTimeout(() => {
                signupForm.reset();
                submitButton.textContent = originalText;
                submitButton.style.background = '';
            }, 3000);
        });
    }
    
    // Add scroll-based animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.week-card, .level-card, .project-category, .comparison-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add parallax effect to hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            hero.style.opacity = 1 - (scrolled / window.innerHeight);
        }
    });
    
    // Dynamic stats counter on hero
    const stats = document.querySelectorAll('.stat-number');
    let counted = false;
    
    window.addEventListener('scroll', function() {
        if (!counted && window.pageYOffset < window.innerHeight) {
            stats.forEach(stat => {
                const target = stat.textContent;
                if (target !== '∞') {
                    let current = 0;
                    const increment = parseInt(target) / 30;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= parseInt(target)) {
                            stat.textContent = target;
                            clearInterval(timer);
                        } else {
                            stat.textContent = Math.floor(current);
                        }
                    }, 50);
                }
            });
            counted = true;
        }
    });
});

// ===== ANALYTICS DASHBOARD FUNCTIONALITY =====

// Initialize dashboard data from localStorage
let dashboardData = {
    currentLevel: 'Apprentice',
    levelProgress: 0,
    completedWeeks: [],
    projectCount: 0,
    totalClicks: 0,
    firstVisit: null,
    lastVisit: null,
    milestones: []
};

// Load data from localStorage
function loadDashboardData() {
    const saved = localStorage.getItem('aiBuilderDashboard');
    if (saved) {
        dashboardData = JSON.parse(saved);
    } else {
        dashboardData.firstVisit = new Date().toISOString();
    }
    dashboardData.lastVisit = new Date().toISOString();
    saveDashboardData();
}

// Save data to localStorage
function saveDashboardData() {
    localStorage.setItem('aiBuilderDashboard', JSON.stringify(dashboardData));
}

// Update dashboard display
function updateDashboard() {
    // Update level display
    const levelName = document.getElementById('currentLevelName');
    const levelProgress = document.getElementById('levelProgress');
    const progressPercent = document.getElementById('progressPercent');
    
    if (levelName) levelName.textContent = dashboardData.currentLevel;
    if (levelProgress) levelProgress.style.width = dashboardData.levelProgress + '%';
    if (progressPercent) progressPercent.textContent = dashboardData.levelProgress;
    
    // Update completed weeks
    const completedWeeksEl = document.getElementById('completedWeeks');
    if (completedWeeksEl) completedWeeksEl.textContent = dashboardData.completedWeeks.length;
    
    // Restore week checkboxes
    dashboardData.completedWeeks.forEach(week => {
        const checkbox = document.getElementById('week' + week);
        if (checkbox) checkbox.checked = true;
    });
    
    // Update project count
    const projectCount = document.getElementById('projectCount');
    if (projectCount) projectCount.textContent = dashboardData.projectCount;
    
    // Update engagement stats
    const totalClicks = document.getElementById('totalClicks');
    if (totalClicks) totalClicks.textContent = dashboardData.totalClicks;
    
    const daysActive = document.getElementById('daysActive');
    if (daysActive && dashboardData.firstVisit) {
        const days = Math.floor((new Date() - new Date(dashboardData.firstVisit)) / (1000 * 60 * 60 * 24)) + 1;
        daysActive.textContent = days;
    }
    
    const lastVisit = document.getElementById('lastVisit');
    if (lastVisit && dashboardData.lastVisit) {
        const lastDate = new Date(dashboardData.lastVisit);
        const today = new Date();
        const isToday = lastDate.toDateString() === today.toDateString();
        lastVisit.textContent = isToday ? 'Today' : lastDate.toLocaleDateString();
    }
    
    const streak = document.getElementById('streak');
    if (streak && dashboardData.firstVisit) {
        const days = Math.floor((new Date() - new Date(dashboardData.firstVisit)) / (1000 * 60 * 60 * 24)) + 1;
        streak.textContent = days + (days === 1 ? ' day' : ' days');
    }
    
    // Restore milestones
    dashboardData.milestones.forEach(milestone => {
        const checkbox = document.getElementById(milestone);
        if (checkbox) checkbox.checked = true;
    });
    
    // Update level based on progress
    updateLevel();
}

// Update level based on completed items
function updateLevel() {
    const totalProgress = dashboardData.completedWeeks.length * 20 + dashboardData.projectCount * 5;
    let newLevel = 'Apprentice';
    let progress = 0;
    
    if (totalProgress >= 80) {
        newLevel = 'Unstoppable';
        progress = 100;
    } else if (totalProgress >= 60) {
        newLevel = 'Force Multiplier';
        progress = ((totalProgress - 60) / 20) * 100;
    } else if (totalProgress >= 40) {
        newLevel = 'Architect';
        progress = ((totalProgress - 40) / 20) * 100;
    } else if (totalProgress >= 20) {
        newLevel = 'Operator';
        progress = ((totalProgress - 20) / 20) * 100;
    } else {
        newLevel = 'Apprentice';
        progress = (totalProgress / 20) * 100;
    }
    
    dashboardData.currentLevel = newLevel;
    dashboardData.levelProgress = Math.min(Math.round(progress), 100);
    saveDashboardData();
}

// Add project
function addProject() {
    dashboardData.projectCount++;
    saveDashboardData();
    updateDashboard();
    
    // Check milestone
    if (dashboardData.projectCount === 1) {
        const milestone2 = document.getElementById('milestone2');
        if (milestone2 && !milestone2.checked) {
            milestone2.checked = true;
            dashboardData.milestones.push('milestone2');
            saveDashboardData();
        }
    }
    if (dashboardData.projectCount >= 5) {
        const milestone4 = document.getElementById('milestone4');
        if (milestone4 && !milestone4.checked) {
            milestone4.checked = true;
            dashboardData.milestones.push('milestone4');
            saveDashboardData();
        }
    }
}

// Reset projects
function resetProjects() {
    if (confirm('Are you sure you want to reset your project count?')) {
        dashboardData.projectCount = 0;
        saveDashboardData();
        updateDashboard();
    }
}

// Export progress
function exportProgress() {
    const data = JSON.stringify(dashboardData, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ai-builder-progress.json';
    a.click();
    URL.revokeObjectURL(url);
}

// Reset dashboard
function resetDashboard() {
    if (confirm('Are you sure you want to reset ALL your progress? This cannot be undone.')) {
        localStorage.removeItem('aiBuilderDashboard');
        dashboardData = {
            currentLevel: 'Apprentice',
            levelProgress: 0,
            completedWeeks: [],
            projectCount: 0,
            totalClicks: 0,
            firstVisit: new Date().toISOString(),
            lastVisit: new Date().toISOString(),
            milestones: []
        };
        saveDashboardData();
        location.reload();
    }
}

// Track clicks
function trackClick() {
    dashboardData.totalClicks++;
    saveDashboardData();
    updateDashboard();
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    // Press 'C' to scroll to challenge
    if (e.key === 'c' || e.key === 'C') {
        if (!e.target.matches('input, textarea, select')) {
            scrollToChallenge();
        }
    }
});

// Track user engagement (placeholder for future analytics)
function trackEngagement(action, label) {
    console.log(`Engagement: ${action} - ${label}`);
    // Future: Send to analytics platform
}

// Add click tracking to CTA buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('cta-primary')) {
        trackEngagement('CTA Click', e.target.textContent);
        trackClick();
    }
    
    if (e.target.closest('.week-card')) {
        const weekTitle = e.target.closest('.week-card').querySelector('.week-title').textContent;
        trackEngagement('Week Card Click', weekTitle);
        trackClick();
    }
    
    if (e.target.closest('.project-item')) {
        const projectTitle = e.target.closest('.project-item').querySelector('h4').textContent;
        trackEngagement('Project Click', projectTitle);
        trackClick();
    }
});

// Initialize dashboard on page load
document.addEventListener('DOMContentLoaded', function() {
    loadDashboardData();
    updateDashboard();
    
    // Add event listeners for week checkboxes
    const weekCheckboxes = document.querySelectorAll('.week-checkbox');
    weekCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const weekNum = parseInt(this.id.replace('week', ''));
            if (this.checked) {
                if (!dashboardData.completedWeeks.includes(weekNum)) {
                    dashboardData.completedWeeks.push(weekNum);
                }
            } else {
                dashboardData.completedWeeks = dashboardData.completedWeeks.filter(w => w !== weekNum);
            }
            saveDashboardData();
            updateDashboard();
        });
    });
    
    // Add event listeners for milestone checkboxes
    const milestoneCheckboxes = document.querySelectorAll('.milestone-checkbox');
    milestoneCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                if (!dashboardData.milestones.includes(this.id)) {
                    dashboardData.milestones.push(this.id);
                }
            } else {
                dashboardData.milestones = dashboardData.milestones.filter(m => m !== this.id);
            }
            saveDashboardData();
        });
    });
});

// Progressive enhancement: Add hover sound effect (optional, commented out)
/*
function playHoverSound() {
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIGGS57OihUhELTKXh8bllHAU2jdXvz3oqBSh+zPDajzsKElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2CBhiuuzpoVIRC0yl4fG5ZRwFNo3V7896KgUofszw2o87ChJcsejsq1gVCEOc3fLBbiQFL4TP89uJNggYYrrs6aFSEQtMpeHxuWUcBTaN1e/PeioFKH7M8NqPOwoSXLHo7KtYFQhDnN3ywW4kBS+Ez/PbiTYIGGK67OmhUhELTKXh8bllHAU2jdXvz3oqBSh+zPDajzsKElyx6OyrWBUIQ5zd8sFuJAUvhM/z24k2CBhiuuzpoVIRC0yl4fG5ZRwFNo3V7896KgUofszw2o87ChJcsejsq1gVCEOc3fLBbiQFL4TP89uJNggYYrrs6aFSEQtMpeHxuWUcBTaN1e/PeioFKH7M8NqPOwoSXLHo7KtYFQhDnN3ywW4kBS+Ez/PbiTYIGGK67OmhUhELTKXh8bllHAU2jdXvz3oqBSh+zPDajzsKElyx6OyrWBUIQ5zd8sFuJAUvhM/z24k2CBhiuuzpoVIRC0yl4fG5ZRwFNo3V7896KgUofszw2o87ChJcsejsq1gVCEOc3fLBbiQFL4TP89uJNggYYrrs6aFSEQtMpeHxuWUcBTaN1e/PeioFKH7M8NqPOwoSXLHo7KtYFQhDnN3ywW4kBS+Ez/PbiTYIGGK67OmhUhELTKXh8bllHAU2jdXvz3oqBSh+zPDajzsKElyx6OyrWBUIQ5zd8sFuJAUvhM/z24k2CBhiuuzpoVIRC0yl4fG5ZRwFNo3V7896KgUofszw2o87ChJcsejsq1gVCEOc3fLBbiQFL4TP89uJNggYYrrs6aFSEQtMpeHxuWUcBTaN1e/PeioFKH7M8NqPOwoSXLHo7KtYFQhDnN3ywW4kBS+Ez/PbiTYIGGK67OmhUhELTKXh8bllHAU2jdXvz3oqBSh+zPDajzsKElyx6OyrWBUIQ5zd8sFuJAUvhM/z24k2CBhiuuzpoVIRC0yl4fG5ZRwFNo3V7896KgUofszw2o87ChJcsejsq1gVCEOc3fLBbiQFL4TP89uJNggYYrrs6aFSEQtMpeHxuWUcBTaN1e/PeioFKH7M8NqPOwoSXLHo7KtYFQhDnN3ywW4kBS+Ez/PbiTYIGGK67OmhUhELTKXh8bllHAU2jdXvz3oqBSh+zPDajzsKElyx6OyrWBUIQ5zd8sFuJAUvhM/z24k2CBhiuuzpoVIRC0yl4fG5ZRwFNo3V7896KgUofszw2o87ChJcsejsq1gVCEOc3fLBbiQFL4TP89uJNggYYrrs6aFSEQtMpeHxuWUcBTaN1e/PeioFKH7M8NqPOwoSXLHo7KtYFQhDnN3ywW4kBS+Ez/PbiTYIGGK67OmhUhELTKXh8bllHAU2jdXvz3oqBSh+zPDajzsKElyx6OyrWBUIQ5zd8sFuJAUvhM/z24k2CBhiuuzpoVIRC0yl4fG5ZRwFNo3V7896KgUofszw2o87ChJcsejsq1gVCEOc3fLBbiQFL4TP89uJNggYYrrs6aFSEQtMpeHxuWUcBTaN1e/PeioFKH7M8NqPOwoSXLHo7KtYFQhDnN3ywW4kBS+Ez/PbiTYIGGK67OmhUhELTKXh8bllHAU2jdXvz3oqBSh+zPDajzsKElyx6OyrWBUIQ5zd8sFuJAU=');
    audio.volume = 0.1;
    audio.play().catch(e => console.log('Audio play failed'));
}
*/
