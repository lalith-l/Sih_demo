document.addEventListener('DOMContentLoaded', () => {

    const uploadImageBtn = document.getElementById('uploadImageBtn');
    const imageUploadInput = document.getElementById('imageUploadInput'); 
    const recordVoiceBtn = document.getElementById('recordVoiceBtn');
    const typeTextBtn = document.getElementById('typeTextBtn');
    const timeline = document.getElementById('timeline');
    const sendSmsBtn = document.getElementById('sendSmsBtn');
    const smsStatus = document.getElementById('sms-status');
    const alertsContainer = document.getElementById('alerts-container');
    const nutrientAlert = document.getElementById('nutrient-alert');
    

    uploadImageBtn.addEventListener('click', () => {
        imageUploadInput.click();
    });

    imageUploadInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        const processingAlert = createAlert('processing', '🧠 Analyzing your image with AI...', 'Please wait.');
        alertsContainer.prepend(processingAlert);
        
        setTimeout(() => {
            processingAlert.remove();
            const landProfile = {
                Farmer: "Demo Farmer (Image Upload)",
                Land: "Alluvial Soil - Paddy Land",
                Soil: "pH 6.8, Organic Carbon 0.9%, Nitrogen Low"
            };
            const diagnosisAlert = createAlert('diagnosis', "Land Profile Detected!", JSON.stringify(landProfile));
            alertsContainer.prepend(diagnosisAlert);

            generateQR(JSON.stringify(landProfile));
        }, 1500);
    });

    timeline.addEventListener('input', () => {
        if (timeline.value === '3') {
            nutrientAlert.classList.remove('hidden');
        } else {
            nutrientAlert.classList.add('hidden');
        }
    });

    sendSmsBtn.addEventListener('click', () => {
        smsStatus.textContent = 'Processing: Identifying farmers in a 10km radius...';
        smsStatus.className = 'sms-status-message processing';
        setTimeout(() => {
            smsStatus.textContent = 'Success! SMS alert sent to 35 farmers within a 10km radius.';
            smsStatus.className = 'sms-status-message success';
        }, 2000);
    });


const modal = document.getElementById('input-modal');
const modalTitle = document.getElementById('modal-title');
const modalSubtitle = document.getElementById('modal-subtitle');
const modalTextarea = document.getElementById('modal-textarea');
const modalSubmitBtn = document.getElementById('modal-submit-btn');
const modalCloseBtn = document.getElementById('modal-close-btn');
let currentInputMode = 'text';

function openModal(mode) {
    currentInputMode = mode;
    if (mode === 'voice') {
        modalTitle.textContent = 'Report via Voice';
        modalSubtitle.textContent = "Your speech will be transcribed here. For now, please type your observation.";
    } else {
        modalTitle.textContent = 'Report via Text';
        modalSubtitle.textContent = "Describe the issue with your crop or soil.";
    }
    modal.classList.add('active');
    modal.style.display = 'flex'; 
}

function closeModal() {
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none'; 
        modalTextarea.value = ''; 
    }, 300);
}

recordVoiceBtn.addEventListener('click', () => {
    openModal('voice');
});

typeTextBtn.addEventListener('click', () => {
    openModal('text');
});

modalCloseBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

modalSubmitBtn.addEventListener('click', () => {
    const userInput = modalTextarea.value;
    if (!userInput) {
        alert('Please describe the problem before submitting.');
        return;
    }

    const landProfile = {
        Farmer: `Demo Farmer (${currentInputMode} input)`,
        Input: userInput,
        Analysis: "Possible nutrient deficiency detected.",
        Recommendation: "Consider applying a balanced NPK fertilizer."
    };

    const diagnosisAlert = createAlert(
        'diagnosis', 
        'Land Profile Detected!', 
        JSON.stringify(landProfile, null, 2) 
    );
    alertsContainer.prepend(diagnosisAlert);
    
    generateQR(JSON.stringify(landProfile));
    const malayalamSummary = "നിങ്ങളുടെ വിവരണം ഞങ്ങൾ വിശകലനം ചെയ്തു. പോഷകങ്ങളുടെ കുറവ് കണ്ടെത്താൻ സാധ്യതയുണ്ട്.";
    speak(malayalamSummary, 'ml-IN');

    closeModal();
});
    function createAlert(type, title, message) {
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert';
        
        let icon = '💡';
        if (type === 'diagnosis') icon = '🚨';
        if (type === 'error') icon = '❌';
        if (type === 'processing') icon = '🧠';

        alertDiv.innerHTML = `
            <span class="icon">${icon}</span>
            <div class="alert-content">
                <h3>${title}</h3>
                <p>${message}</p>
            </div>
        `;
        return alertDiv;
    }
    let qrCode;

    function generateQR(data) {
        document.getElementById("qrcode").innerHTML = "";
        qrCode = new QRCode(document.getElementById("qrcode"), {
            text: data,
            width: 150,
            height: 150,
        });
    }

    function onScanSuccess(decodedText, decodedResult) {
        document.getElementById("result").innerText = decodedText;
    }

    function onScanFailure(error) {
    }

    let html5QrcodeScanner = new Html5QrcodeScanner(
        "reader", { fps: 10, qrbox: 200 }
    );

    html5QrcodeScanner.render(onScanSuccess, onScanFailure);

});

    const alertsFeed = document.getElementById("alerts-container");
    const simulateBtn = document.getElementById("simulateAlertBtn");

    const sampleAlerts = [
        {
            type: "weather",
            icon: "🌧️",
            title: "Rain Expected Tomorrow",
            message: "Avoid pesticide spraying in the next 24 hrs to prevent wash-off."
        },
        {
            type: "pest",
            icon: "🐛",
            title: "Pest Outbreak Detected Nearby",
            message: "Leaf spot reported within 10km radius. Inspect your brinjal crop today."
        },
        {
            type: "market",
            icon: "📈",
            title: "Market Price Surge",
            message: "Rice price increased by 5% in Cochin mandi. Consider early harvest."
        }
    ];

    function addAlert(alert) {
        const alertDiv = document.createElement("div");
        alertDiv.className = `alert ${alert.type}`;
        alertDiv.innerHTML = `
            <span class="icon">${alert.icon}</span>
            <div class="alert-content">
                <h3>${alert.title}</h3>
                <p>${alert.message}</p>
            </div>
        `;
        alertsFeed.prepend(alertDiv);
    }

    let alertIndex = 0;
    function simulateAlert() {
        addAlert(sampleAlerts[alertIndex]);
        alertIndex = (alertIndex + 1) % sampleAlerts.length;
    }

    setTimeout(simulateAlert, 1000);
    setTimeout(simulateAlert, 3000);
    setTimeout(simulateAlert, 5000);

    simulateBtn.addEventListener("click", simulateAlert);
let spectralChart;

function initSpectralChart() {
    const spectralCtx = document.getElementById('spectralChart');
    if (!spectralCtx) return;
    
    const ctx = spectralCtx.getContext('2d');
    const wavelengths = [];
    const healthyData = [];
    const currentData = [];

    for (let i = 400; i <= 2500; i += 100) {
        wavelengths.push(i + 'nm');
        
        let healthy = 0.05;
        if (i >= 700 && i <= 1300) healthy = 0.45 + Math.random() * 0.1; 
        if (i >= 500 && i <= 600) healthy = 0.08 + Math.random() * 0.02; 
        
        let current = healthy * (0.85 + Math.random() * 0.15);
        
        healthyData.push(healthy);
        currentData.push(current);
    }

    spectralChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: wavelengths,
            datasets: [{
                label: 'Current Crop',
                data: currentData,
                borderColor: '#1a237e',
                backgroundColor: 'rgba(26, 35, 126, 0.1)',
                fill: true,
                tension: 0.4
            }, {
                label: 'Healthy Reference',
                data: healthyData,
                borderColor: '#28a745',
                backgroundColor: 'rgba(40, 167, 69, 0.1)',
                fill: false,
                tension: 0.4,
                borderDash: [5, 5]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: { font: { size: 10 } }
                }
            },
            scales: {
                x: { title: { display: true, text: 'Wavelength' } },
                y: { title: { display: true, text: 'Reflectance' }, min: 0, max: 0.6 }
            }
        }
    });
}

window.runSpectralScan = function() {
    const loading = document.getElementById('farmVitalsLoading');
    loading.style.display = 'flex';

    setTimeout(() => {
        updateSpectralMetrics();
        updateSpectralChart();
        addSpectralAlert();
        loading.style.display = 'none';
    }, 2500);
};

function updateSpectralMetrics() {
    const metrics = {
        ndvi: (0.65 + Math.random() * 0.15).toFixed(2),
        lai: (3.2 + Math.random() * 1.2).toFixed(1),
        chlorophyll: (35 + Math.random() * 10).toFixed(1),
        moisture: (10 + Math.random() * 8).toFixed(1)
    };

    document.getElementById('ndviValue').textContent = metrics.ndvi;
    document.getElementById('laiValue').textContent = metrics.lai;
    document.getElementById('chlorophyllValue').textContent = metrics.chlorophyll;
    document.getElementById('moistureValue').textContent = metrics.moisture + '%';

    updateMetricStatus('ndviValue', metrics.ndvi, [0.7, 0.5]);
    updateMetricStatus('laiValue', metrics.lai, [3.5, 2.0]);
    updateMetricStatus('chlorophyllValue', metrics.chlorophyll, [35, 25]);
    updateMetricStatus('moistureValue', metrics.moisture, [15, 10]);
}

function updateMetricStatus(elementId, value, thresholds) {
    const element = document.getElementById(elementId);
    const numValue = parseFloat(value);
    
    element.style.color = numValue >= thresholds[0] ? '#28a745' : 
                         numValue >= thresholds[1] ? '#ffc107' : '#dc3545';
}

function updateSpectralChart() {
    if (spectralChart) {
        const newData = spectralChart.data.datasets[0].data.map(value => 
            Math.max(0, value + (Math.random() - 0.5) * 0.05)
        );
        spectralChart.data.datasets[0].data = newData;
        spectralChart.update();
    }
}

function addSpectralAlert() {
    const alerts = [
        '<strong>📊 Scan Complete:</strong> New hyperspectral data acquired. Overall plant health improved 3% since last scan.',
        '<strong>🌡️ Heat Stress:</strong> Thermal infrared indicates elevated canopy temperature. Monitor irrigation needs.',
        '<strong>🎯 Growth Analysis:</strong> Crop development 5% ahead of seasonal average. Early harvest possible.'
    ];
    

    const alertContainer = document.getElementById('spectralAlerts');
    const newAlert = document.createElement('div');
    newAlert.className = 'analysis-status';
    newAlert.style.cssText = 'padding: 10px; border-radius: 6px; margin-bottom: 10px; font-size: 0.9em; background: #d1ecf1; color: #0c5460; border: 1px solid #bee5eb;';
    newAlert.innerHTML = alerts[Math.floor(Math.random() * alerts.length)];
    
    alertContainer.insertBefore(newAlert, alertContainer.firstChild);
    
    if (alertContainer.children.length > 3) {
        alertContainer.removeChild(alertContainer.lastChild);
    }
}

setTimeout(initSpectralChart, 1000);