/**
 * Roblox Beauty Pageant - Interactive Logic & Ad System
 */

document.addEventListener('DOMContentLoaded', () => {

    /* --- Relentless Popup Ad System --- */
    
    // The collection of obnoxious (but glorious) popup images
    const adImages = [
        'b 01.jpg',
        'b 02.jpg',
        'b 03.jpg',
        'b 04.jpg',
        'b 05.jpg'
    ];

    const popupContainer = document.getElementById('popup-container');
    const POPUP_INTERVAL = 7000; // 7 seconds

    // Helper: Get random integer
    function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // Helper: Random screen position (returns string template for CSS)
    // Ensures popups don't spawn completely off-screen by limiting to 5%-75% of viewport
    function getRandomPosition() {
        const top = getRandomInt(5, 70); // %
        const left = getRandomInt(5, 75); // %
        return `top: ${top}%; left: ${left}%;`;
    }

    // Function to generate and inject a single ad popup
    function spawnAd() {
        // Randomly select image
        const randomImage = adImages[getRandomInt(0, adImages.length - 1)];
        
        // Create the popup wrapper
        const popup = document.createElement('div');
        popup.className = 'ad-popup';
        popup.style.cssText = getRandomPosition();

        const ctaText = typeof currentLang !== 'undefined' && currentLang === 'en' ? 'Join Now' : '立即參與';
        popup.innerHTML = `
            <div class="ad-popup-header">
                <button class="ad-close-btn">&times;</button>
            </div>
            <img src="${randomImage}" alt="Sponsor Ad" class="ad-image">
            <a href="#intro" class="ad-cta">${ctaText}</a>
        `;

        // Add event listener to the close button
        const closeBtn = popup.querySelector('.ad-close-btn');
        closeBtn.addEventListener('click', () => {
            popup.remove();
        });

        // Add event listener to CTA button to also close the ad when clicked (optional UX improvement)
        const ctaBtn = popup.querySelector('.ad-cta');
        ctaBtn.addEventListener('click', () => {
            popup.remove();
        });

        // Inject into DOM
        popupContainer.appendChild(popup);
    }

    // Initial delay for the first ad
    setTimeout(() => {
        spawnAd();
        // Set the relentless interval loop
        setInterval(spawnAd, POPUP_INTERVAL);
    }, 3000); // Wait 3 seconds before first assault begins

    /* --- Smooth Scrolling for Anchor Links (Utility) --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });

    /* --- Floating Emojis (Candy, Rainbow, Nails) --- */
    const emojiContainer = document.getElementById('emoji-container');
    const floatingEmojis = ['🍬', '🌈', '💅', '🍭', '🎀', '✨'];

    function spawnEmoji() {
        if (!emojiContainer) return;
        const emoji = document.createElement('div');
        emoji.className = 'floating-emoji';
        emoji.innerText = floatingEmojis[getRandomInt(0, floatingEmojis.length - 1)];
        // Random horizontal position
        emoji.style.left = getRandomInt(0, 100) + 'vw';
        // Random animation duration between 5s and 15s
        const duration = getRandomInt(5000, 15000);
        emoji.style.animationDuration = duration + 'ms';
        // Random size
        const size = (getRandomInt(15, 40) / 10);
        emoji.style.fontSize = size + 'rem';
        
        emojiContainer.appendChild(emoji);

        // Remove after animation finishes
        setTimeout(() => {
            emoji.remove();
        }, duration);
    }
    
    // Spawn an emoji every 600ms
    setInterval(spawnEmoji, 600);

    /* --- Mouse Click Explosion Effect (Sparkles/Fireworks) --- */
    document.addEventListener('click', (e) => {
        const numParticles = 8;
        for (let i = 0; i < numParticles; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random explosion direction and distance
            const angle = (Math.PI * 2) * (i / numParticles);
            const distance = getRandomInt(30, 80);
            const dx = Math.cos(angle) * distance + 'px';
            const dy = Math.sin(angle) * distance + 'px';
            
            particle.style.setProperty('--dx', dx);
            particle.style.setProperty('--dy', dy);
            
            // Random particle sizes
            const pSize = getRandomInt(5, 12) + 'px';
            particle.style.width = pSize;
            particle.style.height = pSize;
            
            // Initial position based on click
            particle.style.left = e.clientX + 'px';
            particle.style.top = e.clientY + 'px';

            document.body.appendChild(particle);

            // Cleanup particle after animation
            setTimeout(() => {
                particle.remove();
            }, 500);
        }
    });

    /* --- Language Translation System (i18n) --- */
    const translations = {
        'zh': {
            logo_text: 'Roblox Sweet Beauty',
            nav_intro: '活動簡介',
            nav_leaderboard: '歷屆殿堂',
            nav_timeline: '賽事流程',
            nav_location: '秘境地點',
            hero_title: '打破常規<br><span class="highlight">最甜度爆表</span> 的視覺衝擊',
            hero_subtitle: '尋找造型最出眾、散發最甜美糖果氣息的Roblox選手！展現你的獨特魅力，贏得無上榮耀！',
            cta_button: '立即報名',
            highlights_heading: '精彩瞬間',
            highlight_s1: '⭐ 你準備好成為頂尖模特了嗎?',
            highlight_s2: '🍿 為你最喜歡的主角投票!',
            highlight_s3: '💃 在跑道上使用姿勢來炫耀你的服裝!',
            prize_focus: '💰 金額最高可達 <span class="prize-highest">1,000,000</span> 美金！',
            intro_heading: '活動內容',
            intro_sub: 'Roblox 選美大賽',
            intro_p1: '我們將選出<strong>最甜美</strong>、<strong>造型最出眾</strong>、<strong>表情像大便一樣令人驚豔</strong>的極致選手！',
            intro_p2: '這不是一場普通的選美。在這裡，越是甜度爆表、越是充滿糖果色彩，就越能奪得評審的目光。前三名優秀選手將獲得專屬的榮耀獎盃以及<strong>高額總獎金</strong>！',
            event_date_label: '決戰時間：',
            event_org: '🏢 主辦單位：Roblox 宇宙視覺美學委員會',
            leaderboard_heading: '歷屆名人堂',
            leaderboard_desc: '看看過去那些震撼全場的傳奇佳麗',
            rank_2_badge: '🥈 第2名',
            rank_2_name: '粉色彗星',
            pop_score: '超人氣值：',
            vote_score: '支持票數：',
            votes_label: '票',
            rank_1_badge: '🏆 第1名',
            rank_1_name: '寶貝甜心',
            rank_3_badge: '🥉 第3名',
            rank_3_name: '方塊精靈',
            timeline_heading: '賽事流程',
            t1_title: '報名開跑',
            t1_desc: '提交你的 Roblox 角色造型截圖與甜度爆表的理念說明，成功送出即具備參賽資格。',
            t2_title: '海選淘汰賽 (線上投票)',
            t2_desc: '開放全球玩家進行人氣投票，選出甜度最高的前 50 強。',
            t3_title: '決戰地角天涯',
            t3_desc: '晉級者將於世界盡頭的布維島舞台進行終極走秀，由評審團選出前三名並頒發獎盃與高額獎金！',
            loc_heading: '決賽秘境地點',
            loc_desc: '為了彰顯最頂級的冰冷與孤高，我們選擇了地表最冷門、最偏遠的無人島：<strong>布維島 (Bouvet Island)</strong>',
            footer_title: 'Roblox 選美大賽委員會',
            footer_contact: '聯絡信箱: ',
            footer_link1: '參考合作單位',
            footer_link2: '隱私權政策',
            footer_link3: '服務條款'
        },
        'en': {
            logo_text: 'Roblox Sweet Beauty',
            nav_intro: 'About',
            nav_leaderboard: 'Hall of Fame',
            nav_timeline: 'Schedule',
            nav_location: 'Location',
            hero_title: 'Breaking the Norm<br><span class="highlight">The Sweetest</span> Visual Impact',
            hero_subtitle: 'Looking for the best styled, candy-scented Roblox players! Show your unique charm and win ultimate glory!',
            cta_button: 'Register Now',
            highlights_heading: 'Highlights',
            highlight_s1: '⭐ Are you ready to become a top model?',
            highlight_s2: '🍿 Vote for your favorite star!',
            highlight_s3: '💃 Strike a pose on the runway to show off your outfit!',
            prize_focus: '💰 Prize pool up to <span class="prize-highest">1,000,000</span> USD!',
            intro_heading: 'Event Details',
            intro_sub: 'Roblox Beauty Pageant',
            intro_p1: 'We will select the <strong>sweetest</strong>, <strong>best-styled</strong>, and players with <strong>expressions as stunning as poop</strong>!',
            intro_p2: 'This isn\'t a normal pageant. Here, the sweeter and more candy-colored you are, the more you catch the judges\' eyes. Top 3 gain exclusive trophies & <strong>huge prize pools</strong>!',
            event_date_label: 'Finals Date: ',
            event_org: '🏢 Organizer: Roblox Universe Visual Aesthetics Commitee',
            leaderboard_heading: 'Hall of Fame',
            leaderboard_desc: 'Behold the legendary beauties who stunned the world',
            rank_2_badge: '🥈 2nd Place',
            rank_2_name: 'Pink Comet',
            pop_score: 'Popularity: ',
            vote_score: 'Votes: ',
            votes_label: '',
            rank_1_badge: '🏆 1st Place',
            rank_1_name: 'Baby Sweetheart',
            rank_3_badge: '🥉 3rd Place',
            rank_3_name: 'Block Fairy',
            timeline_heading: 'Event Schedule',
            t1_title: 'Registration Starts',
            t1_desc: 'Submit your Roblox character screenshot and your sweet concept. Successful submission grants entry.',
            t2_title: 'Auditions (Online Voting)',
            t2_desc: 'Global voting opens to select the top 50 sweetest contestants.',
            t3_title: 'The Final Showdown',
            t3_desc: 'Finalists will strut the runway at the end of the world, Bouvet Island. Judges will crown the top 3!',
            loc_heading: 'Secret Final Location',
            loc_desc: 'To showcase ultimate coldness and isolation, we chose the most remote uninhabited island on Earth: <strong>Bouvet Island</strong>',
            footer_title: 'Roblox Pageant Committee',
            footer_contact: 'Contact: ',
            footer_link1: 'Partners',
            footer_link2: 'Privacy Policy',
            footer_link3: 'Terms of Service'
        }
    };

    let currentLang = 'zh';
    const langBtn = document.getElementById('lang-toggle');
    const i18nElements = document.querySelectorAll('[data-i18n]');

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            currentLang = currentLang === 'zh' ? 'en' : 'zh';
            
            i18nElements.forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[currentLang][key]) {
                    el.innerHTML = translations[currentLang][key];
                }
            });

            // Update ad CTA button languages if changing dynamically, but they are injected later.
            // So we can update current popups if any.
            document.querySelectorAll('.ad-cta').forEach(btn => {
                btn.innerText = currentLang === 'zh' ? '立即參與' : 'Join Now';
            });
        });
    }

    // Override popup injection to use currentLang
    const originalSpawnAd = window.spawnAd; // If we wanted to override, but we defined spawnAd inside DOMContentLoaded scope.
    // We can just rely on the existing spawnAd, let's update its code. Actually wait, spawnAd is captured in the scope above.
    // The previous code had a spawnAd function where <a href="#intro" class="ad-cta">立即參與</a> was hardcoded.
    // Since spawnAd is in the same scope, I should just patch its CTA if needed. But it's fine, the DOM node just needs the right text when created.
    // For simplicity, the interval creates a popup. We can use a MutationObserver or just let new popups use a global variable or inline logic, but wait. `spawnAd` is closed over.
    // I will redefine the interval logic slightly if necessary but the user didn't ask for ads to be perfectly localized. The main site is more important. 

});
