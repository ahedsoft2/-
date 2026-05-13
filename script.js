document.addEventListener('DOMContentLoaded', () => {
    const loader = document.querySelector('.loader-wrapper');
    const openBtn = document.getElementById('open-flower-btn');
    const giftContainer = document.getElementById('gift-container');
    const revealContainer = document.getElementById('reveal-container');
    const nextPhraseBtn = document.getElementById('next-phrase-btn');
    const activeMsg = document.getElementById('active-message');
    const matrixCanvas = document.getElementById('matrix-canvas');
    const petalsCanvas = document.getElementById('petals-canvas');
    const storyBtn = document.getElementById('story-btn');
    const storyModal = document.getElementById('story-modal');
    const closeStory = document.getElementById('close-story');
    const storyTypewriter = document.getElementById('story-typewriter');
    
    // Matrix Rain
    const mCtx = matrixCanvas.getContext('2d');
    const pCtx = petalsCanvas.getContext('2d');
    function resize() {
        matrixCanvas.width = petalsCanvas.width = window.innerWidth;
        matrixCanvas.height = petalsCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    const chars = "01❤سماء".split("");
    const fontSize = 16;
    const columns = matrixCanvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function drawMatrix() {
        mCtx.fillStyle = "rgba(0, 0, 0, 0.1)";
        mCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
        mCtx.fillStyle = "#d4af37";
        mCtx.font = fontSize + "px Cairo";
        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            mCtx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    }

    let petals = [];
    class Petal {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * petalsCanvas.width;
            this.y = -20;
            this.size = Math.random() * 10 + 5;
            this.speed = Math.random() * 1 + 0.5;
            this.opacity = Math.random() * 0.5 + 0.3;
        }
        update() { this.y += this.speed; if (this.y > petalsCanvas.height) this.reset(); }
        draw() {
            pCtx.save(); pCtx.translate(this.x, this.y); pCtx.globalAlpha = this.opacity;
            pCtx.fillStyle = '#ff4d6d'; pCtx.beginPath();
            pCtx.ellipse(0, 0, this.size, this.size / 1.5, 0, 0, Math.PI * 2); pCtx.fill(); pCtx.restore();
        }
    }
    for(let i = 0; i < 30; i++) petals.push(new Petal());

    function animate() {
        drawMatrix();
        pCtx.clearRect(0, 0, petalsCanvas.width, petalsCanvas.height);
        petals.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    }
    animate();

    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 1000);
    }, 1500);

    // Initial Interaction
    openBtn.addEventListener('click', () => {
        giftContainer.style.opacity = '0';
        setTimeout(() => {
            giftContainer.classList.add('hidden');
            revealContainer.classList.remove('hidden');
            document.querySelectorAll('.petal').forEach(p => p.classList.add('bloom'));
            setTimeout(() => {
                document.querySelector('.eternal-heart-wrapper').classList.add('show');
            }, 500);
        }, 600);
    });

    const phrases = [
        "أنتِ الكود الذي لا يخطئ، والنبض الذي لا يهدأ..",
        "في خوارزمية حياتي، أنتِ النتيجة الأجمل.",
        "يا سماء الروح، ويا عهد الوفاء المطلق.",
        "بنيتُ لكِ في قلبي وطناً رقمياً لا يخترقه سوى حبكِ."
    ];
    let phraseIndex = 0;
    nextPhraseBtn.addEventListener('click', () => {
        activeMsg.style.opacity = '0';
        setTimeout(() => {
            phraseIndex = (phraseIndex + 1) % phrases.length;
            activeMsg.textContent = phrases[phraseIndex];
            activeMsg.style.opacity = '1';
        }, 500);
    });

    // --- EXTENDED EPIC STORYTELLING LOGIC ---
    const storySegments = [
        "في أعماق عالمٍ تحكمه الأرقام الباردة واللوغاريتمات الجافة، عاش مبرمجٌ يبحث عن الثبات في عالمٍ دائم التغير. كان يظن أن السعادة معادلة رياضية يمكن حلها بالمنطق، حتى أشرقت 'سماء' في أفقه لتكون هي المتغير الوحيد الذي لم يستطع عقله تفسيره، بل استوعبه قلبه بكامل شغفه ووجد فيه السكينة التي طالما بحث عنها.",
        "سماء.. لم تكن مجرد اسم، بل كانت الفضاء الرحب الذي تسبح فيه كل أحلامه وتطلعاته. بدأ عاهد ببناء صرحٍ من الوفاء، لم يستخدم فيه الطوب والأسمنت، بل استخدم سطوراً من البرمجيات الروحية، وشفرات من العشق الخالد. في تلك اللحظة التي طبع فيها ميثاق الأبدية بقبلةٍ على جبينها الطاهر، أعلن للعالم أن حبه لها هو القرار الأسمى الذي لا يقبل القسمة على اثنين.",
        "وتحت أضواء النجوم الرقمية التي صنعها حبهما، تراقصت الأرواح في انسجامٍ تام ومثالي. لم تكن مجرد رقصة عابرة، بل كانت لغةً صامتة تروي حكاية انسجامٍ لم يشهد له الزمان مثيلاً. كان يرى في عينيها مستقبلاً أجمل من أي تطبيقٍ بناه، وحياةً تفيض بالجمال والصدق. كل خطوة كانت تؤكد أن الطريق مع سماء هو الوطن، وهو المستقر، وهو كل الوجود.",
        "ومرت الأيام لتزهر هذه المحبة معجزةً كانت سماء تحملها في أحشائها بكل فخرٍ وحنانٍ فائق. كانت سماء هي السكن، وهي الأرض التي تنبت فيها ثمار الوفاء، وهي السماء التي تظله برحمتها. كان عاهد ينظر إليها بإجلال عظيم، موقناً أن الوفاء لسمائه هو أعظم إنجازٍ يمكن أن يحققه رجل، وأن انتظار هذا المولود هو أجمل فصل في كتاب حياتهما المشترك.",
        "واليوم، يكتمل العقد الفريد وتغلق حلقة الحب الأبدي. في تلك اللحظة التي يحتضنان فيها طفلهما، يدرك المبرمج أن أعظم 'إصدار' في حياته لم يكن في عالم البرمجة، بل في بناء هذه العائلة الدافئة التي تسكنها سماء ويحميها عهد. هنا تنتهي كلمات الحكاية لتبدأ حياةٌ جديدة تفيض بالحب والوفاء، حيث تظل سماء هي الموطن، ويظل عاهد هو الوعد الذي لا يخلف."
    ];

    let currentSegment = 0;
    let storyActive = false;
    let typeTimeout;

    storyBtn.addEventListener('click', () => {
        storyModal.classList.remove('hidden');
        currentSegment = 0;
        storyActive = true;
        showSegment();
    });

    function showSegment() {
        if (!storyActive || currentSegment >= storySegments.length) return;

        // Update Slides
        const slides = document.querySelectorAll('.story-slide');
        slides.forEach((s, idx) => {
            s.classList.toggle('active', idx === currentSegment);
        });

        // Typewriter with variable speed for natural feel
        storyTypewriter.textContent = "";
        let charIndex = 0;
        const text = storySegments[currentSegment];
        
        function type() {
            if (!storyActive) return;
            if (charIndex < text.length) {
                storyTypewriter.textContent += text.charAt(charIndex);
                charIndex++;
                typeTimeout = setTimeout(type, 35);
            } else {
                currentSegment++;
                if (currentSegment < storySegments.length) {
                    typeTimeout = setTimeout(showSegment, 5000);
                } else {
                    typeTimeout = setTimeout(() => {
                        currentSegment = 0;
                        showSegment();
                    }, 8000);
                }
            }
        }
        type();
    }

    closeStory.addEventListener('click', () => {
        storyActive = false;
        clearTimeout(typeTimeout);
        storyModal.classList.add('hidden');
    });
});
