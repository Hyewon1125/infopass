document.addEventListener("DOMContentLoaded", () => {
    
    const countUp = (targetElement, maxVal) => {
        let currentVal = 0;
        const duration = 1500;
        const frameRate = 1000 / 60;
        const totalFrames = Math.round(duration / frameRate);
        const increment = maxVal / totalFrames;

        const counter = setInterval(() => {
            currentVal += increment;
            if (currentVal >= maxVal) {
                targetElement.textContent = maxVal;
                clearInterval(counter);
            } else {
                targetElement.textContent = Math.floor(currentVal);
            }
        }, frameRate);
    };

    const observerOptions = { threshold: 0.3 };


    const originalChart = document.querySelector('.chart-wrapper .animate-target');
    if (originalChart) {
        const radius = originalChart.r ? originalChart.r.baseVal.value : 40;
        const circumference = 2 * Math.PI * radius;
        originalChart.style.strokeDasharray = `${circumference} ${circumference}`;
        originalChart.style.strokeDashoffset = circumference;

        const originalObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const maxPercent = parseInt(target.getAttribute('data-target'), 10) || 68;
                    const offset = circumference - (maxPercent / 100) * circumference;
                    target.style.strokeDashoffset = offset;

                    const textElement = document.querySelector('.chart-wrapper .percentage-num');
                    if (textElement) countUp(textElement, maxPercent);
                    
                    observer.unobserve(target);
                }
            });
        }, observerOptions);
        
        originalObserver.observe(originalChart);
    }


    const newCharts = document.querySelectorAll('.new-animate-target');
    
    newCharts.forEach(chart => {
        const radius = chart.r ? chart.r.baseVal.value : 40;
        const circumference = 2 * Math.PI * radius;
        chart.style.strokeDasharray = `${circumference} ${circumference}`;
        chart.style.strokeDashoffset = circumference;
    });

    const newChartsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const maxPercent = parseInt(target.getAttribute('data-target'), 10);
                const radius = target.r.baseVal.value;
                const circumference = 2 * Math.PI * radius;

                const offset = circumference - (maxPercent / 100) * circumference;
                target.style.strokeDashoffset = offset;

                const textElement = target.closest('.pie-chart-container').querySelector('.percentage-num');
                if (textElement) countUp(textElement, maxPercent);

                observer.unobserve(target);
            }
        });
    }, observerOptions);

    newCharts.forEach(chart => newChartsObserver.observe(chart));

    const barCharts = document.querySelectorAll('.bar-animate');

    const barObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetWidth = bar.getAttribute('data-width'); 
                
                setTimeout(() => {
                    bar.style.width = targetWidth + '%';
                }, 100);

                observer.unobserve(bar); 
            }
        });
    }, { threshold: 0.3 }); 

    barCharts.forEach(bar => barObserver.observe(bar));
});


    const fadeItems = document.querySelectorAll('.fade-in-item');

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 화면에 나타나면 show 클래스를 붙여줌
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 }); 

    fadeItems.forEach(item => fadeObserver.observe(item));