// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('nav ul');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent document click from immediately closing it
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        const isClickInsideNav = e.target.closest('nav');
        const isClickOnMenuBtn = e.target.closest('.mobile-menu-btn');
        
        if (!isClickInsideNav && !isClickOnMenuBtn && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    });

    // Close mobile menu when clicking on a navigation link
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });

    // Fixed header with shadow on scroll
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.style.boxShadow = 'var(--shadow-hover)';
            header.style.padding = '0.8rem 0';
        } else {
            header.style.boxShadow = 'var(--shadow)';
            header.style.padding = '1rem 0';
        }
    });

    // Journal Cover animations
    const coverItems = document.querySelectorAll('.cover-item');
    
    if (coverItems.length > 0) {
        // Add mouse move effect for 3D rotation
        coverItems.forEach(item => {
            item.addEventListener('mousemove', function(e) {
                const { left, top, width, height } = this.getBoundingClientRect();
                const x = (e.clientX - left) / width - 0.5;
                const y = (e.clientY - top) / height - 0.5;
                
                this.style.transform = `
                    perspective(1000px) 
                    rotateY(${x * 10}deg) 
                    rotateX(${y * -10}deg) 
                    translateY(-10px)
                `;
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateY(0)';
            });
        });
    }

    // Publication list item hover animations
    const pubListItems = document.querySelectorAll('.pub-list-item');
    
    if (pubListItems.length > 0) {
        pubListItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.backgroundColor = 'rgba(26, 118, 210, 0.05)';
                this.style.borderLeft = '4px solid var(--primary-color)';
                this.style.transform = 'translateX(10px)';
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.backgroundColor = 'var(--bg-light)';
                this.style.borderLeft = '4px solid transparent';
                this.style.transform = 'translateX(0)';
            });
        });
        
        // Function to check if elements are in viewport for animation
        function checkPubListItemsScroll() {
            pubListItems.forEach((item, index) => {
                const rect = item.getBoundingClientRect();
                const isInViewport = (
                    rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.9 &&
                    rect.bottom >= 0 &&
                    rect.left >= 0 &&
                    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
                );
                
                if (isInViewport) {
                    // Staggered animation
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateX(0)';
                    }, 100 * (index % 10)); // Reset counter every 10 items for better staggering
                }
            });
        }
        
        // Check positions on load and scroll
        checkPubListItemsScroll();
        window.addEventListener('scroll', checkPubListItemsScroll);
    }

    // Simple publication filters
    const filterButtons = document.querySelectorAll('.simple-filters .filter-btn');
    const pubYearSections = document.querySelectorAll('.pub-year-section');
    
    if (filterButtons.length > 0 && pubYearSections.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Get filter value
                const filter = this.getAttribute('data-filter');
                
                // Filter publications
                if (filter === 'all') {
                    pubYearSections.forEach(section => {
                        section.style.display = 'block';
                    });
                } else {
                    pubYearSections.forEach(section => {
                        if (section.id === `pub-${filter}`) {
                            section.style.display = 'block';
                        } else {
                            section.style.display = 'none';
                        }
                    });
                }
            });
        });
    }

    // Publication items animation on scroll
    const publicationItems = document.querySelectorAll('.publication-item');
    
    if (publicationItems.length > 0) {
        // Add staggered animation delay to publication items
        publicationItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            item.style.transitionDelay = `${index * 0.1}s`;
        });
        
        // Function to check if elements are in viewport
        function checkPublicationsScroll() {
            publicationItems.forEach(item => {
                const rect = item.getBoundingClientRect();
                const isInViewport = (
                    rect.top >= 0 &&
                    rect.left >= 0 &&
                    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
                );
                
                if (isInViewport) {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }
            });
        }
        
        // Check positions on load and scroll
        checkPublicationsScroll();
        window.addEventListener('scroll', checkPublicationsScroll);
    }

    // Simple publication items animation
    const pubItems = document.querySelectorAll('.pub-item');
    
    if (pubItems.length > 0) {
        // Add animation to publication items
        pubItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(20px)';
            item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            item.style.transitionDelay = `${index * 0.1}s`;
        });
        
        // Function to check if elements are in viewport
        function checkPubItemsScroll() {
            pubItems.forEach(item => {
                const rect = item.getBoundingClientRect();
                const isInViewport = (
                    rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.85 &&
                    rect.bottom >= 0 &&
                    rect.left >= 0 &&
                    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
                );
                
                if (isInViewport) {
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }
            });
        }
        
        // Check positions on load and scroll
        checkPubItemsScroll();
        window.addEventListener('scroll', checkPubItemsScroll);
    }

    // Publication filters enhancement for complex layout
    const complexFilterButtons = document.querySelectorAll('.pub-filters:not(.simple-filters) .filter-btn');
    const complexPublicationItems = document.querySelectorAll('.publication-item');
    
    if (complexFilterButtons.length > 0 && complexPublicationItems.length > 0) {
        complexFilterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                complexFilterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Get filter value
                const filter = this.getAttribute('data-filter');
                
                // Filter publications with animation
                if (filter === 'all') {
                    complexPublicationItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.display = 'flex';
                            setTimeout(() => {
                                item.style.opacity = '1';
                                item.style.transform = 'translateY(0)';
                            }, 50);
                        }, index * 100);
                    });
                } else {
                    let visibleItems = 0;
                    complexPublicationItems.forEach((item, index) => {
                        const yearText = item.querySelector('.pub-year').textContent;
                        if (yearText.includes(filter)) {
                            setTimeout(() => {
                                item.style.display = 'flex';
                                setTimeout(() => {
                                    item.style.opacity = '1';
                                    item.style.transform = 'translateY(0)';
                                }, 50);
                            }, visibleItems * 100);
                            visibleItems++;
                        } else {
                            item.style.opacity = '0';
                            item.style.transform = 'translateY(20px)';
                            setTimeout(() => {
                                item.style.display = 'none';
                            }, 300);
                        }
                    });
                }
            });
        });
    }

    // Citation metrics counter animation
    const metrics = document.querySelectorAll('.metric-value');
    
    if (metrics.length > 0) {
        const animateCounter = (counter, target) => {
            const finalValue = parseInt(target.replace('+', ''));
            let currentValue = 0;
            const increment = Math.ceil(finalValue / 50);
            const duration = 1500; // Animation duration in ms
            const interval = duration / (finalValue / increment);
            
            const timer = setInterval(() => {
                currentValue += increment;
                if (currentValue >= finalValue) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = currentValue;
                }
            }, interval);
        };
        
        const handleIntersection = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target.textContent;
                    setTimeout(() => {
                        animateCounter(entry.target, target);
                    }, 300);
                    observer.unobserve(entry.target);
                }
            });
        };
        
        const observer = new IntersectionObserver(handleIntersection, {
            threshold: 0.5
        });
        
        metrics.forEach(metric => {
            observer.observe(metric);
        });
    }

    // Team member cards hover effect enhancement
    const teamMembers = document.querySelectorAll('.team-member');
    
    if (teamMembers.length > 0) {
        teamMembers.forEach(member => {
            const memberImage = member.querySelector('.member-image img');
            const memberName = member.querySelector('.member-info h3');
            
            // Create subtle movement on hover
            member.addEventListener('mouseenter', function() {
                memberImage.style.transform = 'scale(1.08)';
                memberName.style.color = 'var(--primary-color)';
            });
            
            member.addEventListener('mouseleave', function() {
                memberImage.style.transform = 'scale(1)';
                memberName.style.color = 'var(--primary-dark)';
            });
            
            // Add tilt effect
            member.addEventListener('mousemove', function(e) {
                const { left, top, width, height } = this.getBoundingClientRect();
                const x = (e.clientX - left) / width - 0.5;
                const y = (e.clientY - top) / height - 0.5;
                
                this.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${y * -5}deg) translateY(-7px)`;
            });
            
            member.addEventListener('mouseleave', function() {
                this.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateY(0)';
            });
        });
    }

    // Past members hover effect
    const pastMembers = document.querySelectorAll('.past-members li');
    
    if (pastMembers.length > 0) {
        pastMembers.forEach(member => {
            member.addEventListener('mouseenter', function() {
                this.style.backgroundColor = 'var(--bg-color)';
            });
            
            member.addEventListener('mouseleave', function() {
                this.style.backgroundColor = 'var(--bg-light)';
            });
        });
    }

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formObject = {};
            
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Here you would typically send the data to a server
            // For demo purposes, we'll just log it and show a success message
            console.log('Form submitted:', formObject);
            
            // Show success message
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.textContent = 'Thank you! Your message has been sent.';
            successMessage.style.color = 'var(--primary-color)';
            successMessage.style.fontWeight = '500';
            successMessage.style.marginTop = '1rem';
            
            this.appendChild(successMessage);
            
            // Reset form
            this.reset();
            
            // Remove success message after 5 seconds
            setTimeout(() => {
                successMessage.remove();
            }, 5000);
        });
    }

    // Add animation to research cards on scroll
    const researchCards = document.querySelectorAll('.research-card');
    
    if (researchCards.length > 0) {
        function checkScroll() {
            researchCards.forEach(card => {
                const cardTop = card.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                
                if (cardTop < windowHeight * 0.8) {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }
            });
        }
        
        // Set initial state for cards
        researchCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
        
        // Check scroll position on load and scroll
        checkScroll();
        window.addEventListener('scroll', checkScroll);
    }

    // Interactive hover effects for team members
    document.querySelectorAll('.profiles a').forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Add particles effect to hero section background (optional - uncomment if desired)
    /*
    const heroSection = document.querySelector('.hero');
    
    if (heroSection) {
        const particles = document.createElement('div');
        particles.className = 'particles';
        heroSection.appendChild(particles);
        
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random position, size and animation duration
            const size = Math.random() * 8 + 3;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            particle.style.animationDuration = `${Math.random() * 10 + 5}s`;
            
            particles.appendChild(particle);
        }
    }
    */

    // Research page animations and interactions
    if (document.querySelector('.research')) {
        // Animate research cards on scroll
        const researchCards = document.querySelectorAll('.research-card');
        const methodologyItems = document.querySelectorAll('.methodology-item');
        const collaboratorLogos = document.querySelectorAll('.collaborator-logo');
        const fundingLogos = document.querySelectorAll('.funding-logo');
        
        // Function to check if element is in viewport
        function isInViewport(element) {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        }
        
        // Animate elements when they come into view
        function animateOnScroll() {
            // Animate research cards
            researchCards.forEach((card, index) => {
                if (isInViewport(card) && !card.classList.contains('animated')) {
                    setTimeout(() => {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(30px)';
                        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                        
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                            card.classList.add('animated');
                        }, 100);
                    }, index * 150);
                }
            });
            
            // Animate methodology items
            methodologyItems.forEach((item, index) => {
                if (isInViewport(item) && !item.classList.contains('animated')) {
                    setTimeout(() => {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(30px)';
                        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                        
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                            item.classList.add('animated');
                        }, 100);
                    }, index * 150);
                }
            });
            
            // Animate collaborator logos
            collaboratorLogos.forEach((logo, index) => {
                if (isInViewport(logo) && !logo.classList.contains('animated')) {
                    setTimeout(() => {
                        logo.style.opacity = '0';
                        logo.style.transform = 'scale(0.8)';
                        logo.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                        
                        setTimeout(() => {
                            logo.style.opacity = '1';
                            logo.style.transform = 'scale(1)';
                            logo.classList.add('animated');
                        }, 100);
                    }, index * 150);
                }
            });
            
            // Animate funding logos
            fundingLogos.forEach((logo, index) => {
                if (isInViewport(logo) && !logo.classList.contains('animated')) {
                    setTimeout(() => {
                        logo.style.opacity = '0';
                        logo.style.transform = 'scale(0.8)';
                        logo.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                        
                        setTimeout(() => {
                            logo.style.opacity = '1';
                            logo.style.transform = 'scale(1)';
                            logo.classList.add('animated');
                        }, 100);
                    }, index * 150);
                }
            });
        }
        
        // Initialize animations
        window.addEventListener('scroll', animateOnScroll);
        
        // Trigger once on page load
        setTimeout(animateOnScroll, 300);
        
        // Handle research points hover effects
        const researchPoints = document.querySelectorAll('.research-points li');
        researchPoints.forEach(point => {
            point.addEventListener('mouseenter', () => {
                point.style.paddingLeft = '30px';
                point.style.color = 'var(--primary-dark)';
            });
            
            point.addEventListener('mouseleave', () => {
                point.style.paddingLeft = '25px';
                point.style.color = '#666';
            });
        });
    }

    // Publications filter/search bar functionality
    const searchInput = document.getElementById('pub-search-input');
    const yearSelect = document.getElementById('pub-year-select');
    const applyBtn = document.getElementById('pub-filter-apply');
    if (searchInput && yearSelect && applyBtn) {
        const allYearSections = Array.from(document.querySelectorAll('.publications-list'));
        const allYearHeadings = Array.from(document.querySelectorAll('#publications-section > h2'));

        function filterPublications() {
            const keyword = searchInput.value.trim().toLowerCase();
            const selectedYear = yearSelect.value;
            let anyVisible = false;

            // Hide all year sections by default
            allYearSections.forEach(section => section.style.display = 'none');
            allYearHeadings.forEach(h => h.style.display = 'none');

            // For each year section, check if any pub matches
            allYearSections.forEach((section, idx) => {
                const yearHeading = allYearHeadings[idx];
                let sectionHasVisible = false;
                // Select all li elements (with or without class)
                const pubItems = Array.from(section.querySelectorAll('li'));
                pubItems.forEach(item => {
                    const text = item.textContent.toLowerCase();
                    // Special handling for Book Chapters and Patents
                    const isBookChapters = yearHeading && yearHeading.textContent.trim().toLowerCase().includes('book chapters');
                    const isPatents = yearHeading && yearHeading.textContent.trim().toLowerCase().includes('patents');
                    const matchesKeyword = !keyword || text.includes(keyword);
                    let matchesYear = false;
                    if (!selectedYear) {
                        matchesYear = true;
                    } else if (isBookChapters && selectedYear === 'Book Chapters') {
                        matchesYear = true;
                    } else if (isPatents && selectedYear === 'Patents') {
                        matchesYear = true;
                    } else if (yearHeading && yearHeading.textContent.includes(selectedYear)) {
                        matchesYear = true;
                    }
                    const show = matchesKeyword && matchesYear;
                    item.style.display = show ? '' : 'none';
                    if (show) sectionHasVisible = true;
                });
                if (sectionHasVisible && (
                    !selectedYear ||
                    (yearHeading && yearHeading.textContent.includes(selectedYear)) ||
                    (yearHeading && yearHeading.textContent.trim().toLowerCase().includes('book chapters') && selectedYear === 'Book Chapters') ||
                    (yearHeading && yearHeading.textContent.trim().toLowerCase().includes('patents') && selectedYear === 'Patents')
                )) {
                    section.style.display = '';
                    if (yearHeading) yearHeading.style.display = '';
                    anyVisible = true;
                }
            });
        }

        applyBtn.addEventListener('click', filterPublications);
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                filterPublications();
            }
        });
        yearSelect.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                filterPublications();
            }
        });
    }
}); 