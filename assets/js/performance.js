// Performance Monitoring and Optimization Script
(function() {
    'use strict';
    
    // Performance monitoring
    const performanceObserver = {
        // Monitor Core Web Vitals
        observeWebVitals: function() {
            // Largest Contentful Paint
            if ('PerformanceObserver' in window) {
                const lcp = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    const lastEntry = entries[entries.length - 1];
                    console.log('LCP:', lastEntry.startTime);
                    
                    // Log if LCP is poor (>2.5s)
                    if (lastEntry.startTime > 2500) {
                        console.warn('Poor LCP detected:', lastEntry.startTime + 'ms');
                    }
                });
                
                try {
                    lcp.observe({ entryTypes: ['largest-contentful-paint'] });
                } catch (e) {
                    console.log('LCP observer not supported');
                }
                
                // First Input Delay
                const fid = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach((entry) => {
                        console.log('FID:', entry.processingStart - entry.startTime);
                        
                        // Log if FID is poor (>100ms)
                        if (entry.processingStart - entry.startTime > 100) {
                            console.warn('Poor FID detected:', (entry.processingStart - entry.startTime) + 'ms');
                        }
                    });
                });
                
                try {
                    fid.observe({ entryTypes: ['first-input'] });
                } catch (e) {
                    console.log('FID observer not supported');
                }
                
                // Cumulative Layout Shift
                const cls = new PerformanceObserver((list) => {
                    let clsValue = 0;
                    const entries = list.getEntries();
                    
                    entries.forEach((entry) => {
                        if (!entry.hadRecentInput) {
                            clsValue += entry.value;
                        }
                    });
                    
                    console.log('CLS:', clsValue);
                    
                    // Log if CLS is poor (>0.1)
                    if (clsValue > 0.1) {
                        console.warn('Poor CLS detected:', clsValue);
                    }
                });
                
                try {
                    cls.observe({ entryTypes: ['layout-shift'] });
                } catch (e) {
                    console.log('CLS observer not supported');
                }
            }
        },
        
        // Monitor resource loading
        observeResources: function() {
            if ('PerformanceObserver' in window) {
                const resourceObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach((entry) => {
                        // Log slow resources (>1s)
                        if (entry.duration > 1000) {
                            console.warn('Slow resource:', entry.name, entry.duration + 'ms');
                        }
                        
                        // Log large resources (>500KB)
                        if (entry.transferSize > 500000) {
                            console.warn('Large resource:', entry.name, (entry.transferSize / 1024).toFixed(2) + 'KB');
                        }
                    });
                });
                
                try {
                    resourceObserver.observe({ entryTypes: ['resource'] });
                } catch (e) {
                    console.log('Resource observer not supported');
                }
            }
        },
        
        // Performance metrics summary
        logMetrics: function() {
            if ('performance' in window && 'timing' in performance) {
                const timing = performance.timing;
                const navigation = performance.navigation;
                
                const metrics = {
                    'DNS Lookup': timing.domainLookupEnd - timing.domainLookupStart,
                    'TCP Connection': timing.connectEnd - timing.connectStart,
                    'Server Response': timing.responseEnd - timing.requestStart,
                    'DOM Content Loaded': timing.domContentLoadedEventEnd - timing.navigationStart,
                    'Window Load': timing.loadEventEnd - timing.navigationStart,
                    'Navigation Type': navigation.type === 0 ? 'Navigation' : navigation.type === 1 ? 'Reload' : 'Back/Forward'
                };
                
                console.group('Performance Metrics');
                Object.entries(metrics).forEach(([key, value]) => {
                    if (typeof value === 'number' && value > 0) {
                        console.log(`${key}: ${value}ms`);
                    } else {
                        console.log(`${key}: ${value}`);
                    }
                });
                console.groupEnd();
            }
        }
    };
    
    // Image optimization utilities
    const imageOptimizer = {
        // Add loading="lazy" to images without it
        optimizeImages: function() {
            const images = document.querySelectorAll('img:not([loading])');
            images.forEach(img => {
                if (!img.hasAttribute('loading')) {
                    img.setAttribute('loading', 'lazy');
                }
            });
        },
        
        // Convert background images to lazy-loaded img tags where appropriate
        optimizeBackgroundImages: function() {
            const elementsWithBg = document.querySelectorAll('[style*="background-image"]');
            elementsWithBg.forEach(element => {
                const style = element.getAttribute('style');
                const urlMatch = style.match(/url\(['"]?([^'"]+)['"]?\)/);
                
                if (urlMatch && urlMatch[1]) {
                    // Add data-bg attribute for lazy loading
                    element.setAttribute('data-bg', urlMatch[1]);
                    element.style.backgroundImage = 'none';
                    element.classList.add('lazy-bg');
                }
            });
        }
    };
    
    // Resource prefetching
    const resourcePrefetcher = {
        prefetchCriticalResources: function() {
            const criticalResources = [
                '/css/style.css',
                '/js/main.js',
                'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css'
            ];
            
            criticalResources.forEach(resource => {
                const link = document.createElement('link');
                link.rel = 'prefetch';
                link.href = resource;
                document.head.appendChild(link);
            });
        },
        
        preconnectToOrigins: function() {
            const origins = [
                'https://images.unsplash.com',
                'https://cdnjs.cloudflare.com',
                'https://fonts.googleapis.com',
                'https://fonts.gstatic.com'
            ];
            
            origins.forEach(origin => {
                const link = document.createElement('link');
                link.rel = 'preconnect';
                link.href = origin;
                link.crossOrigin = 'anonymous';
                document.head.appendChild(link);
            });
        }
    };
    
    // Initialize performance monitoring
    function initPerformanceMonitoring() {
        // Start monitoring immediately
        performanceObserver.observeWebVitals();
        performanceObserver.observeResources();
        
        // Log metrics after page load
        window.addEventListener('load', () => {
            setTimeout(() => {
                performanceObserver.logMetrics();
            }, 100);
        });
        
        // Optimize images
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                imageOptimizer.optimizeImages();
                imageOptimizer.optimizeBackgroundImages();
            });
        } else {
            imageOptimizer.optimizeImages();
            imageOptimizer.optimizeBackgroundImages();
        }
        
        // Prefetch resources
        resourcePrefetcher.preconnectToOrigins();
        
        // Memory usage monitoring (if available)
        if (performance.memory) {
            setInterval(() => {
                const memory = performance.memory;
                const usedPercent = (memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100;
                
                if (usedPercent > 80) {
                    console.warn('High memory usage:', usedPercent.toFixed(2) + '%');
                }
            }, 30000); // Check every 30 seconds
        }
        
        console.log('🚀 Performance monitoring initialized');
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPerformanceMonitoring);
    } else {
        initPerformanceMonitoring();
    }
    
    // Export for manual usage
    window.performanceTools = {
        observer: performanceObserver,
        imageOptimizer: imageOptimizer,
        resourcePrefetcher: resourcePrefetcher
    };
    
})();