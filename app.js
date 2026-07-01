/**
 * Author Branding Masterclass JS
 * Handles countdown, interactive tools, carousel, accordions, and exit intent popup.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       Toast Notification System
       ========================================================================== */
    const toast = document.getElementById('toast');
    
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }

    /* ==========================================================================
       Mobile Menu Toggle
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close menu when clicking links
    document.querySelectorAll('.nav-link, .apply-nav-btn').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    /* ==========================================================================
       Sticky Countdown Timer (Rolling 3 Days for Urgency)
       ========================================================================== */
    const countdownBar = document.getElementById('countdown-bar');
    
    // Set deadline: 3 days from the moment the user opens the page (to preserve constant urgency)
    let deadline = localStorage.getItem('abm_earlybird_deadline');
    if (!deadline) {
        const now = new Date();
        now.setDate(now.getDate() + 3); // 3 days rolling
        deadline = now.getTime();
        localStorage.setItem('abm_earlybird_deadline', deadline);
    } else {
        deadline = parseInt(deadline, 10);
        // Reset if deadline already passed to simulate persistent campaign
        if (deadline < new Date().getTime()) {
            const now = new Date();
            now.setDate(now.getDate() + 3);
            deadline = now.getTime();
            localStorage.setItem('abm_earlybird_deadline', deadline);
        }
    }

    function updateTimer() {
        const now = new Date().getTime();
        const difference = deadline - now;

        if (difference <= 0) {
            countdownBar.textContent = "혜택 기간 종료";
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        const pad = (num) => String(num).padStart(2, '0');
        countdownBar.textContent = `${days}일 ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    }

    setInterval(updateTimer, 1000);
    updateTimer();

    /* ==========================================================================
       Interactive Tools Tab Switcher
       ========================================================================== */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    /* ==========================================================================
       Tool 1: 1-Sentence Planner
       ========================================================================== */
    const inputTarget = document.getElementById('input-target');
    const inputPain = document.getElementById('input-pain');
    const inputSolution = document.getElementById('input-solution');
    const plannerResult = document.getElementById('planner-result');
    const copyPlannerBtn = document.getElementById('copy-planner');

    function updatePlannerResult() {
        const target = inputTarget.value.trim();
        const pain = inputPain.value.trim();
        const solution = inputSolution.value.trim();

        if (!target && !pain && !solution) {
            plannerResult.innerHTML = `<p class="placeholder-text">모든 항목을 입력하시면 프리미엄 책 기획서 1문장이 완성됩니다.</p>`;
            copyPlannerBtn.disabled = true;
            return;
        }

        const tText = target || "[대상 독자]";
        const pText = pain || "[핵심 아픔]";
        const sText = solution || "[핵심 솔루션]";

        plannerResult.innerHTML = `
            <p style="font-family: inherit; line-height: 2;">
                이 책은 <strong style="color: var(--color-gold); font-weight: 700;">${tText}</strong>(이)가 겪는 
                <strong style="color: var(--color-gold); font-weight: 700;">${pText}</strong> 문제를 극복하기 위해, 
                <strong style="color: var(--color-gold); font-weight: 700;">${sText}</strong>(이)라는 독창적인 돌파구를 제시하는 
                최상위 퍼스널 브랜딩 기획서입니다.
            </p>
        `;

        // Only enable copy button if all fields are filled
        copyPlannerBtn.disabled = !(target && pain && solution);
    }

    [inputTarget, inputPain, inputSolution].forEach(input => {
        input.addEventListener('input', updatePlannerResult);
    });

    copyPlannerBtn.addEventListener('click', () => {
        const text = plannerResult.textContent.trim().replace(/\s+/g, ' ');
        navigator.clipboard.writeText(text).then(() => {
            showToast('기획 컨셉이 클립보드에 복사되었습니다!');
        });
    });

    /* ==========================================================================
       Tool 2: TOC (Table of Contents) Builder
       ========================================================================== */
    const tocInputs = [
        document.getElementById('toc-ch1'),
        document.getElementById('toc-ch2'),
        document.getElementById('toc-ch3'),
        document.getElementById('toc-ch4'),
        document.getElementById('toc-ch5')
    ];
    const tocResult = document.getElementById('toc-result');
    const copyTocBtn = document.getElementById('copy-toc');

    function updateTocResult() {
        let outputHtml = '';
        const chapterTitles = ["Why", "What", "How - Part 1", "How - Part 2", "Vision"];
        
        tocInputs.forEach((input, index) => {
            const val = input.value.trim() || `제 ${index + 1}장 주제를 입력하세요`;
            outputHtml += `
                <div class="preview-toc-item">
                    <strong>제 ${index + 1}장 [${chapterTitles[index]}]</strong>
                    <span>${val}</span>
                </div>
            `;
        });
        tocResult.innerHTML = outputHtml;
    }

    tocInputs.forEach(input => {
        input.addEventListener('input', updateTocResult);
    });

    copyTocBtn.addEventListener('click', () => {
        let copyText = '[나의 퍼스널 브랜딩 책 목차 구성안]\n\n';
        const chapterTitles = ["Why", "What", "How - Part 1", "How - Part 2", "Vision"];
        
        tocInputs.forEach((input, index) => {
            const val = input.value.trim();
            copyText += `제 ${index + 1}장 [${chapterTitles[index]}]: ${val}\n`;
        });

        navigator.clipboard.writeText(copyText).then(() => {
            showToast('목차 구성안 전체가 복사되었습니다!');
        });
    });

    // Run initially
    updateTocResult();

    /* ==========================================================================
       Tool 3: Publisher Pitcher
       ========================================================================== */
    const pitchAuthor = document.getElementById('pitch-author');
    const pitchField = document.getElementById('pitch-field');
    const pitchBookname = document.getElementById('pitch-bookname');
    const pitchTarget = document.getElementById('pitch-target');
    const pitchResult = document.getElementById('pitch-result');
    const copyPitchBtn = document.getElementById('copy-pitch');

    function updatePitchResult() {
        const author = pitchAuthor.value.trim();
        const field = pitchField.value.trim();
        const bookname = pitchBookname.value.trim();
        const target = pitchTarget.value.trim();

        if (!author && !field && !bookname && !target) {
            pitchResult.innerHTML = `<p class="placeholder-text">작가명 및 도서 기본 정보를 입력하시면 이메일 투고안이 자동 렌더링됩니다.</p>`;
            copyPitchBtn.disabled = true;
            return;
        }

        const aText = author || "[작가 성함]";
        const fText = field || "[나의 주요 전문 직무 분야]";
        const bText = bookname || "[작성 완료한 도서 가제]";
        const tgText = target || "[핵심 핵심 타깃 독자층]";

        pitchResult.innerHTML = `
<div style="font-family: inherit; line-height: 1.6; font-size: 0.9rem;">
<strong>제목: [신간 출간 투고] 《${bText}》 원고 검토의 건 - ${aText} 드림</strong><br><br>
안녕하세요, 귀사 편집부 편집장님 및 편집진 여러분.<br><br>
저는 ${fText} 분야에서 활동 중인 예비 작가 ${aText}입니다.<br><br>
이번에 은퇴 및 전직 등 인생 2막을 준비하며 퍼스널 브랜드 가치 구축을 꿈꾸는 <strong>${tgText}</strong>을 핵심 독자층으로 설정한 신간 비즈니스 기획서, <strong>《${bText}》</strong>의 단행본 초고 작성을 완료하여 정중하게 출판 기획 제안을 올립니다.<br><br>
본 원고는 독자들이 즉시 실천할 수 있는 핵심 프로세스를 담고 있어, 시장 내 퍼스널 브랜드 구축서들 중에서도 충분한 출판 가치를 가질 것이라 확신합니다.<br><br>
바쁘신 일정 가운데 기획 제안서 및 일부 초고 원고 파일을 첨부드리오니 검토를 간곡히 부탁드립니다.<br><br>
감사합니다.<br><br>
<strong>${aText} 올림</strong>
</div>
        `;

        copyPitchBtn.disabled = !(author && field && bookname && target);
    }

    [pitchAuthor, pitchField, pitchBookname, pitchTarget].forEach(input => {
        input.addEventListener('input', updatePitchResult);
    });

    copyPitchBtn.addEventListener('click', () => {
        // Strip tags for raw text copy
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = pitchResult.innerHTML;
        const text = tempDiv.textContent.trim();
        
        navigator.clipboard.writeText(text).then(() => {
            showToast('출판사 투고 메일이 복사되었습니다!');
        });
    });

    /* ==========================================================================
       Student Review Portfolio Slider (Carousel)
       ========================================================================== */
    const carouselTrack = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    let currentSlide = 0;

    function getSlideCount() {
        return carouselTrack.querySelectorAll('.carousel-slide').length;
    }

    function updateCarousel() {
        const slideWidth = carouselTrack.querySelector('.carousel-slide').clientWidth;
        carouselTrack.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
    }

    nextBtn.addEventListener('click', () => {
        const slideCount = getSlideCount();
        currentSlide = (currentSlide + 1) % slideCount;
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        const slideCount = getSlideCount();
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        updateCarousel();
    });

    // Resize listener to prevent slide alignment breaking
    window.addEventListener('resize', updateCarousel);

    /* ==========================================================================
       FAQ Accordion System
       ========================================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            
            // Toggle active state
            question.classList.toggle('active');
            
            if (question.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = '0px';
            }

            // Optional: Close other FAQs
            faqQuestions.forEach(otherQ => {
                if (otherQ !== question && otherQ.classList.contains('active')) {
                    otherQ.classList.remove('active');
                    otherQ.nextElementSibling.style.maxHeight = '0px';
                }
            });
        });
    });

    /* ==========================================================================
       Form Submissions
       ========================================================================== */
    const courseForm = document.getElementById('course-form');
    courseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('user-name').value;
        const phone = document.getElementById('user-phone').value;
        const email = document.getElementById('user-email').value;

        // Simulate database submission
        setTimeout(() => {
            showToast(`${name} 작가님의 수강 신청이 완료되었습니다! 안내 자료를 ${email}로 발송했습니다.`);
            courseForm.reset();
        }, 500);
    });

    /* ==========================================================================
       Exit Intent / Retargeting Modal Popup
       ========================================================================== */
    const exitModal = document.getElementById('exit-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalForm = document.getElementById('modal-form');
    const freePdfBtn = document.getElementById('free-pdf-btn');

    let modalShown = sessionStorage.getItem('abm_exit_modal_shown') === 'true';

    function openModal() {
        if (!modalShown) {
            exitModal.classList.add('active');
            sessionStorage.setItem('abm_exit_modal_shown', 'true');
            modalShown = true;
        }
    }

    function closeModal() {
        exitModal.classList.remove('active');
    }

    // Trigger on cursor exiting viewport to the top
    document.addEventListener('mouseleave', (e) => {
        if (e.clientY < 20) {
            openModal();
        }
    });

    // Also link Hero "Free E-Book Button" directly to open modal
    freePdfBtn.addEventListener('click', (e) => {
        e.preventDefault();
        // Allow re-opening if clicked explicitly
        exitModal.classList.add('active');
    });

    modalCloseBtn.addEventListener('click', closeModal);
    exitModal.addEventListener('click', (e) => {
        if (e.target === exitModal) {
            closeModal();
        }
    });

    modalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('modal-email').value;
        
        setTimeout(() => {
            showToast(`축하합니다! ${email}로 핵심 요약 가이드북이 전송되었습니다.`);
            modalForm.reset();
            closeModal();
        }, 500);
    });
});
