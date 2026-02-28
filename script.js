// Function to calculate factorial
function factorial(n) {
    if (n === 0 || n === 1) {
        return BigInt(1);
    }
    let result = BigInt(1);
    for (let i = 2; i <= n; i++) {
        result *= BigInt(i);
    }
    return result;
}

// Store all factorial data
const factorialData = [];

// Initialize statistics
function updateStats() {
    const largestFactorial = factorial(30);
    document.getElementById('largestDigits').textContent = largestFactorial.toString().length;
}

// Generate factorial table
const tableBody = document.getElementById('factorialTableBody');

for (let i = 1; i <= 30; i++) {
    const fact = factorial(i);
    factorialData.push({ number: i, factorial: fact.toString() });
    
    const row = document.createElement('tr');
    const numberCell = document.createElement('td');
    const factorialCell = document.createElement('td');
    const actionCell = document.createElement('td');
    
    numberCell.className = 'number';
    numberCell.textContent = i;
    
    factorialCell.className = 'factorial-result';
    factorialCell.textContent = fact.toString();
    
    const copyBtn = document.createElement('button');
    copyBtn.textContent = '📋 Copy';
    copyBtn.className = 'copy-btn';
    copyBtn.onclick = () => copyToClipboard(i + '! = ' + fact.toString());
    actionCell.appendChild(copyBtn);
    
    row.appendChild(numberCell);
    row.appendChild(factorialCell);
    row.appendChild(actionCell);
    tableBody.appendChild(row);
}

// Update stats on load
updateStats();

// Search functionality
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    const rows = tableBody.getElementsByTagName('tr');
    
    for (let i = 0; i < rows.length; i++) {
        const cells = rows[i].getElementsByTagName('td');
        const numberText = cells[0].textContent.toLowerCase();
        const factorialText = cells[1].textContent.toLowerCase();
        
        if (numberText.includes(searchTerm) || factorialText.includes(searchTerm)) {
            rows[i].style.display = '';
        } else {
            rows[i].style.display = 'none';
        }
    }
});

// Custom factorial calculation
function calculateCustom() {
    const input = document.getElementById('customNumber');
    const number = parseInt(input.value);
    const resultBox = document.getElementById('customResult');
    const resultTitle = document.getElementById('resultTitle');
    const resultContent = document.getElementById('resultContent');
    
    if (isNaN(number) || number < 0 || number > 1000) {
        alert('Please enter a number between 0 and 1000');
        return;
    }
    
    const startTime = performance.now();
    const result = factorial(number);
    const endTime = performance.now();
    
    resultTitle.textContent = `${number}!`;
    resultContent.textContent = result.toString();
    resultBox.classList.add('show');
    
    // Show a toast notification
    showToast(`Calculated ${number}! in ${(endTime - startTime).toFixed(2)}ms`);
}

// Copy to clipboard function
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('✓ Copied to clipboard!');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showToast('✓ Copied to clipboard!');
    });
}

// Show toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-out';
        toast.addEventListener('animationend', () => {
            document.body.removeChild(toast);
        });
    }, 2000);
}

// Clear search and results
function clearResults() {
    searchInput.value = '';
    document.getElementById('customNumber').value = '';
    document.getElementById('customResult').classList.remove('show');
    
    // Show all rows
    const rows = tableBody.getElementsByTagName('tr');
    for (let i = 0; i < rows.length; i++) {
        rows[i].style.display = '';
    }
}

// Allow Enter key to calculate
document.getElementById('customNumber').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        calculateCustom();
    }
});
