// Particle Animation with Three.js
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    camera.position.z = 50;

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;

    const posArray = new Float32Array(particlesCount * 3);
    const colorsArray = new Float32Array(particlesCount * 3);

    const colors = [
        [0.91, 0.96, 0.97],
        [0.72, 0.83, 0.90],
        [0.38, 0.65, 0.98],
        [0.29, 0.87, 0.50],
        [0.83, 0.77, 0.88]
    ];

    for (let i = 0; i < particlesCount * 3; i += 3) {

        posArray[i] = (Math.random() - 0.5) * 100;
        posArray[i + 1] = (Math.random() - 0.5) * 100;
        posArray[i + 2] = (Math.random() - 0.5) * 100;

        const color = colors[Math.floor(Math.random() * colors.length)];

        colorsArray[i] = color[0];
        colorsArray[i + 1] = color[1];
        colorsArray[i + 2] = color[2];
    }

    particlesGeometry.setAttribute(
        'position',
        new THREE.BufferAttribute(posArray, 3)
    );

    particlesGeometry.setAttribute(
        'color',
        new THREE.BufferAttribute(colorsArray, 3)
    );

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.3,
        vertexColors: true,
        transparent: true,
        opacity: 0.8
    });

    const particlesMesh = new THREE.Points(
        particlesGeometry,
        particlesMaterial
    );

    scene.add(particlesMesh);

    let time = 0;

    function animate() {

        requestAnimationFrame(animate);

        time += 0.001;

        particlesMesh.rotation.y = time * 0.5;
        particlesMesh.rotation.x = time * 0.3;

        renderer.render(scene, camera);
    }

    animate();

    window.addEventListener("resize", () => {

        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);

    });
}


// MAIN APP
document.addEventListener("DOMContentLoaded", () => {

    initParticles();

    const speechInput = document.getElementById("speechInput");
    const charCount = document.getElementById("charCount");
    const checkBtn = document.getElementById("checkBtn");
    const loadingSection = document.getElementById("loadingSection");
    const resultSection = document.getElementById("resultSection");
    const totalChecksEl = document.getElementById("totalChecks");

    let checksCount = 0;


    // Character counter
    speechInput.addEventListener("input", () => {
        charCount.textContent = speechInput.value.length;
    });


    // Sample test buttons
    const sampleButtons = document.querySelectorAll(".sample-btn");

    sampleButtons.forEach(button => {

        button.addEventListener("click", () => {

            const text = button.getAttribute("data-text");

            speechInput.value = text;
            charCount.textContent = text.length;

        });

    });


    // 🎤 Voice Recording Toggle
    const voiceBtn = document.getElementById("voiceBtn");
    const voiceStatus = document.getElementById("voiceStatus");

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    let recognition;
    let isRecording = false;

    if (SpeechRecognition) {

        recognition = new SpeechRecognition();

        recognition.lang = "en-US";
        recognition.continuous = true;
        recognition.interimResults = true;

        voiceBtn.addEventListener("click", () => {

            if (!isRecording) {

                recognition.start();
                isRecording = true;

                voiceBtn.textContent = "⏹ Stop Recording";
                voiceStatus.classList.remove("hidden");

            } else {

                recognition.stop();
                isRecording = false;

                voiceBtn.textContent = "🎤 Start Recording";
                voiceStatus.classList.add("hidden");

            }

        });

        recognition.onresult = function(event) {

            let transcript = "";

            for (let i = event.resultIndex; i < event.results.length; i++) {

                transcript += event.results[i][0].transcript;

            }

            speechInput.value = transcript;
            charCount.textContent = transcript.length;

        };

    } else {

        voiceBtn.addEventListener("click", () => {

            alert("Speech recognition not supported in this browser.");

        });

    }


    // Analyze button
    checkBtn.addEventListener("click", async () => {

        const text = speechInput.value.trim();

        if (!text) {
            alert("Please enter text");
            return;
        }

        loadingSection.classList.remove("hidden");
        resultSection.classList.add("hidden");
        checkBtn.disabled = true;

        try {

            const response = await fetch("/analyze", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    text: text
                })
            });

            if (!response.ok) {
                throw new Error("Server error");
            }

            const data = await response.json();

            setTimeout(() => {

                displayResult(data);

                loadingSection.classList.add("hidden");
                resultSection.classList.remove("hidden");

                checkBtn.disabled = false;

                checksCount++;
                totalChecksEl.textContent = checksCount;

            }, 1200);

        } catch (error) {

            console.error(error);

            alert("Server error. Please try again.");

            loadingSection.classList.add("hidden");
            checkBtn.disabled = false;
        }

    });


    function displayResult(data) {

        const resultIconSvg = document.getElementById("resultIconSvg");
        const resultTitle = document.getElementById("resultTitle");
        const resultMessage = document.getElementById("resultMessage");
        const confidence = document.getElementById("confidence");
        const category = document.getElementById("category");

        if (data.isHateSpeech) {

            resultIconSvg.innerHTML = `
                <circle cx="50" cy="50" r="45" fill="none" stroke="#f87171" stroke-width="4"/>
                <line x1="30" y1="30" x2="70" y2="70" stroke="#f87171" stroke-width="6"/>
                <line x1="70" y1="30" x2="30" y2="70" stroke="#f87171" stroke-width="6"/>
            `;

            resultTitle.textContent = "⚠️ Hate Speech Detected";
            resultTitle.className = "result-title result-warning";

            resultMessage.textContent = "The text contains offensive or harmful language.";

        } else {

            resultIconSvg.innerHTML = `
                <circle cx="50" cy="50" r="45" fill="none" stroke="#4ade80" stroke-width="4"/>
                <path d="M30 50 L45 65 L70 35" fill="none" stroke="#4ade80" stroke-width="6"/>
            `;

            resultTitle.textContent = "✓ Content is Safe";
            resultTitle.className = "result-title result-safe";

            resultMessage.textContent = "No hate speech detected.";

        }

        confidence.textContent = data.confidence + "%";
        category.textContent = data.category;
    }

});