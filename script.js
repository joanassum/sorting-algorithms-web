// Main Application State
const state = {
    array: [],
    arraySize: 40,
    algorithm: 'bubble',
    speed: 50,
    isSorting: false,
    isPaused: false,
    comparisons: 0,
    swaps: 0,
    stepDelay: 100,
    colors: []
};

// DOM Elements
const canvas = document.getElementById('sorting-canvas');
const ctx = canvas.getContext('2d');
const algorithmSelect = document.getElementById('algorithm-select');
const arraySizeSlider = document.getElementById('array-size');
const sizeValue = document.getElementById('size-value');
const speedSlider = document.getElementById('speed');
const speedValue = document.getElementById('speed-value');
const generateBtn = document.getElementById('generate-btn');
const sortBtn = document.getElementById('sort-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const comparisonsEl = document.getElementById('comparisons');
const swapsEl = document.getElementById('swaps');
const timeComplexityEl = document.getElementById('time-complexity');
const spaceComplexityEl = document.getElementById('space-complexity');
const algorithmDescription = document.getElementById('algorithm-description');
const algorithmCode = document.getElementById('algorithm-code');

// Color constants
const COLORS = {
    UNSORTED: '#4a90e2',
    COMPARING: '#ff6b6b',
    SORTED: '#51cf66',
    PIVOT: '#ffd93d'
};

// Initialize the application
function init() {
    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    generateArray();
    
    algorithmSelect.addEventListener('change', handleAlgorithmChange);
    arraySizeSlider.addEventListener('input', handleArraySizeChange);
    speedSlider.addEventListener('input', handleSpeedChange);
    generateBtn.addEventListener('click', generateArray);
    sortBtn.addEventListener('click', startSorting);
    pauseBtn.addEventListener('click', togglePause);
    resetBtn.addEventListener('click', reset);
    
    updateAlgorithmInfo();
    drawArray();
}

// Update canvas size
function updateCanvasSize() {
    const container = canvas.parentElement;
    canvas.width = container.clientWidth;
    canvas.height = 300;
    drawArray();
}

// Generate array
function generateArray() {
    if (state.isSorting) return;
    
    state.array = [];
    state.colors = [];
    
    for (let i = 0; i < state.arraySize; i++) {
        state.array.push(Math.floor(Math.random() * 95) + 5);
        state.colors.push(COLORS.UNSORTED);
    }
    
    state.comparisons = 0;
    state.swaps = 0;
    updateStats();
    drawArray();
}

// Handle algorithm change
function handleAlgorithmChange(e) {
    if (state.isSorting) return;
    state.algorithm = e.target.value;
    updateAlgorithmInfo();
    updateComplexity();
}

// Handle array size change
function handleArraySizeChange(e) {
    if (state.isSorting) return;
    state.arraySize = parseInt(e.target.value);
    sizeValue.textContent = state.arraySize;
    generateArray();
}

// Handle speed change
function handleSpeedChange(e) {
    state.speed = parseInt(e.target.value);
    const speedText = state.speed < 33 ? 'Slow' : state.speed < 66 ? 'Medium' : 'Fast';
    speedValue.textContent = speedText;
    state.stepDelay = 150 - state.speed;
}

// Update algorithm info
function updateAlgorithmInfo() {
    const algo = getAlgorithmInfo(state.algorithm);
    
    algorithmDescription.innerHTML = `
        <h3>${algo.name}</h3>
        <p>${algo.description}</p>
        <h4>How it works:</h4>
        <ol>${algo.steps.map(step => `<li>${step}</li>`).join('')}</ol>
        <div class="complexity">
            <div class="complexity-item"><strong>Best Case:</strong> ${algo.bestCase}</div>
            <div class="complexity-item"><strong>Average Case:</strong> ${algo.averageCase}</div>
            <div class="complexity-item"><strong>Worst Case:</strong> ${algo.worstCase}</div>
            <div class="complexity-item"><strong>Space:</strong> ${algo.space}</div>
        </div>
    `;
    
    algorithmCode.textContent = algo.code;
    if (window.Prism) Prism.highlightElement(algorithmCode);
}

// Get algorithm info
function getAlgorithmInfo(algo) {
    const algorithms = {
        bubble: {
            name: 'Bubble Sort',
            description: 'Simple algorithm that repeatedly compares adjacent elements.',
            steps: ['Compare adjacent elements', 'Swap if wrong order', 'Repeat until sorted'],
            bestCase: 'O(n)', averageCase: 'O(n²)', worstCase: 'O(n²)', space: 'O(1)',
            code: 'function bubbleSort(arr) {\n  for (let i = 0; i < arr.length; i++) {\n    for (let j = 0; j < arr.length - i - 1; j++) {\n      if (arr[j] > arr[j + 1]) {\n        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];\n      }\n    }\n  }\n  return arr;\n}'
        },
        selection: {
            name: 'Selection Sort',
            description: 'Finds minimum element and places it at beginning.',
            steps: ['Find minimum', 'Swap with first unsorted', 'Repeat'],
            bestCase: 'O(n²)', averageCase: 'O(n²)', worstCase: 'O(n²)', space: 'O(1)',
            code: 'function selectionSort(arr) {\n  for (let i = 0; i < arr.length; i++) {\n    let min = i;\n    for (let j = i + 1; j < arr.length; j++) {\n      if (arr[j] < arr[min]) min = j;\n    }\n    if (min !== i) [arr[i], arr[min]] = [arr[min], arr[i]];\n  }\n  return arr;\n}'
        },
        insertion: {
            name: 'Insertion Sort',
            description: 'Builds sorted array one element at a time.',
            steps: ['Take element', 'Insert in correct position', 'Repeat'],
            bestCase: 'O(n)', averageCase: 'O(n²)', worstCase: 'O(n²)', space: 'O(1)',
            code: 'function insertionSort(arr) {\n  for (let i = 1; i < arr.length; i++) {\n    let key = arr[i];\n    let j = i - 1;\n    while (j >= 0 && arr[j] > key) {\n      arr[j + 1] = arr[j];\n      j--;\n    }\n    arr[j + 1] = key;\n  }\n  return arr;\n}'
        },
        merge: {
            name: 'Merge Sort',
            description: 'Divide and conquer algorithm.',
            steps: ['Divide array', 'Sort halves', 'Merge results'],
            bestCase: 'O(n log n)', averageCase: 'O(n log n)', worstCase: 'O(n log n)', space: 'O(n)',
            code: 'function mergeSort(arr) {\n  if (arr.length <= 1) return arr;\n  const mid = Math.floor(arr.length / 2);\n  const left = mergeSort(arr.slice(0, mid));\n  const right = mergeSort(arr.slice(mid));\n  return merge(left, right);\n}'
        },
        quick: {
            name: 'Quick Sort',
            description: 'Uses pivot to partition array.',
            steps: ['Choose pivot', 'Partition array', 'Recursively sort'],
            bestCase: 'O(n log n)', averageCase: 'O(n log n)', worstCase: 'O(n²)', space: 'O(log n)',
            code: 'function quickSort(arr, low = 0, high = arr.length - 1) {\n  if (low < high) {\n    const pi = partition(arr, low, high);\n    quickSort(arr, low, pi - 1);\n    quickSort(arr, pi + 1, high);\n  }\n  return arr;\n}'
        },
        heap: {
            name: 'Heap Sort',
            description: 'Uses binary heap data structure.',
            steps: ['Build heap', 'Extract elements', 'Heapify'],
            bestCase: 'O(n log n)', averageCase: 'O(n log n)', worstCase: 'O(n log n)', space: 'O(1)',
            code: 'function heapSort(arr) {\n  let n = arr.length;\n  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(arr, n, i);\n  for (let i = n - 1; i > 0; i--) {\n    [arr[0], arr[i]] = [arr[i], arr[0]];\n    heapify(arr, i, 0);\n  }\n  return arr;\n}'
        }
    };
    return algorithms[algo] || algorithms.bubble;
}

// Update complexity
function updateComplexity() {
    const algo = getAlgorithmInfo(state.algorithm);
    timeComplexityEl.textContent = algo.worstCase;
    spaceComplexityEl.textContent = algo.space;
}

// Update stats
function updateStats() {
    comparisonsEl.textContent = state.comparisons;
    swapsEl.textContent = state.swaps;
}

// Draw array
function drawArray(highlightIndices = []) {
    const width = canvas.width;
    const height = canvas.height;
    const barWidth = width / state.array.length;
    const maxValue = Math.max(...state.array);
    
    ctx.clearRect(0, 0, width, height);
    
    for (let i = 0; i < state.array.length; i++) {
        const barHeight = (state.array[i] / maxValue) * (height - 20);
        const x = i * barWidth;
        const y = height - barHeight;
        
        let color = state.colors[i];
        if (highlightIndices.includes(i)) color = COLORS.COMPARING;
        
        ctx.fillStyle = color;
        ctx.fillRect(x + 1, y, barWidth - 2, barHeight);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.strokeRect(x + 1, y, barWidth - 2, barHeight);
        
        if (state.array.length <= 30) {
            ctx.fillStyle = '#fff';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(state.array[i], x + barWidth / 2, y - 5);
        }
    }
}

// Start sorting
async function startSorting() {
    if (state.isSorting) return;
    
    state.isSorting = true;
    state.isPaused = false;
    sortBtn.disabled = true;
    pauseBtn.disabled = false;
    algorithmSelect.disabled = true;
    arraySizeSlider.disabled = true;
    generateBtn.disabled = true;
    
    state.colors = state.colors.map(() => COLORS.UNSORTED);
    
    // Run selected algorithm
    switch (state.algorithm) {
        case 'bubble':
            await bubbleSortDemo();
            break;
        case 'selection':
            await selectionSortDemo();
            break;
        case 'insertion':
            await insertionSortDemo();
            break;
        case 'merge':
            await mergeSortDemo();
            break;
        case 'quick':
            await quickSortDemo();
            break;
        case 'heap':
            await heapSortDemo();
            break;
    }
    
    state.colors = state.colors.map(() => COLORS.SORTED);
    drawArray();
    
    state.isSorting = false;
    sortBtn.disabled = false;
    pauseBtn.disabled = true;
    algorithmSelect.disabled = false;
    arraySizeSlider.disabled = false;
    generateBtn.disabled = false;
}

// Toggle pause
function togglePause() {
    if (!state.isSorting) return;
    state.isPaused = !state.isPaused;
    pauseBtn.innerHTML = state.isPaused ? 
        '<i class="fas fa-play"></i> Resume' : 
        '<i class="fas fa-pause"></i> Pause';
}

// Reset
function reset() {
    if (state.isSorting) {
        state.isSorting = false;
        state.isPaused = false;
    }
    
    state.comparisons = 0;
    state.swaps = 0;
    updateStats();
    
    sortBtn.disabled = false;
    pauseBtn.disabled = true;
    pauseBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
    algorithmSelect.disabled = false;
    arraySizeSlider.disabled = false;
    generateBtn.disabled = false;
    
    generateArray();
}

// Sleep function
function sleep(ms) {
    return new Promise(resolve => {
        const start = Date.now();
        function check() {
            if (Date.now() - start >= ms) {
                resolve();
            } else if (!state.isPaused) {
                requestAnimationFrame(check);
            } else {
                setTimeout(() => requestAnimationFrame(check), 100);
            }
        }
        requestAnimationFrame(check);
    });
}

// Bubble sort demo
async function bubbleSortDemo() {
    let n = state.array.length;
    let swapped;
    
    do {
        swapped = false;
        for (let i = 0; i < n - 1; i++) {
            if (state.isPaused) await sleep(100);
            
            drawArray([i, i + 1]);
            await sleep(state.stepDelay);
            
            state.comparisons++;
            updateStats();
            
            if (state.array[i] > state.array[i + 1]) {
                [state.array[i], state.array[i + 1]] = [state.array[i + 1], state.array[i]];
                state.swaps++;
                updateStats();
                swapped = true;
                
                drawArray([i, i + 1]);
                await sleep(state.stepDelay);
            }
        }
        n--;
        state.colors[n] = COLORS.SORTED;
    } while (swapped);
    
    for (let i = 0; i < n; i++) {
        state.colors[i] = COLORS.SORTED;
    }
}

// Selection sort demo
async function selectionSortDemo() {
    const n = state.array.length;
    
    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        
        for (let j = i + 1; j < n; j++) {
            if (state.isPaused) await sleep(100);
            
            drawArray([j, minIdx]);
            await sleep(state.stepDelay);
            
            state.comparisons++;
            updateStats();
            
            if (state.array[j] < state.array[minIdx]) {
                minIdx = j;
            }
        }
        
        if (minIdx !== i) {
            [state.array[i], state.array[minIdx]] = [state.array[minIdx], state.array[i]];
            state.swaps++;
            updateStats();
            
            drawArray([i, minIdx]);
            await sleep(state.stepDelay);
        }
        
        state.colors[i] = COLORS.SORTED;
    }
    
    state.colors[n - 1] = COLORS.SORTED;
}

// Insertion sort demo
async function insertionSortDemo() {
    const n = state.array.length;
    
    for (let i = 1; i < n; i++) {
        let key = state.array[i];
        let j = i - 1;
        
        state.colors[i] = COLORS.COMPARING;
        drawArray([i]);
        await sleep(state.stepDelay);
        
        while (j >= 0 && state.array[j] > key) {
            if (state.isPaused) await sleep(100);
            
            state.comparisons++;
            updateStats();
            
            state.array[j + 1] = state.array[j];
            state.swaps++;
            updateStats();
            
            state.colors[j] = COLORS.COMPARING;
            drawArray([j, j + 1]);
            await sleep(state.stepDelay);
            
            state.colors[j] = COLORS.UNSORTED;
            j--;
        }
        
        state.array[j + 1] = key;
        state.colors[i] = COLORS.SORTED;
        
        for (let k = 0; k <= i; k++) {
            state.colors[k] = COLORS.SORTED;
        }
        
        drawArray();
        await sleep(state.stepDelay);
    }
}

// Merge sort demo
async function mergeSortDemo() {
    await mergeSortHelper(0, state.array.length - 1);
}

async function mergeSortHelper(left, right) {
    if (left >= right) return;
    
    const mid = Math.floor((left + right) / 2);
    
    await mergeSortHelper(left, mid);
    await mergeSortHelper(mid + 1, right);
    await merge(left, mid, right);
}

async function merge(left, mid, right) {
    const leftArr = state.array.slice(left, mid + 1);
    const rightArr = state.array.slice(mid + 1, right + 1);
    
    let i = 0, j = 0, k = left;
    
    while (i < leftArr.length && j < rightArr.length) {
        if (state.isPaused) await sleep(100);
        
        drawArray([left + i, mid + 1 + j]);
        await sleep(state.stepDelay);
        
        state.comparisons++;
        updateStats();
        
        if (leftArr[i] <= rightArr[j]) {
            state.array[k] = leftArr[i];
            i++;
        } else {
            state.array[k] = rightArr[j];
            j++;
            state.swaps++;
            updateStats();
        }
        
        state.colors[k] = COLORS.SORTED;
        k++;
        
        drawArray();
        await sleep(state.stepDelay);
    }
    
    while (i < leftArr.length) {
        state.array[k] = leftArr[i];
        state.colors[k] = COLORS.SORTED;
        i++;
        k++;
        
        drawArray();
        await sleep(state.stepDelay);
    }
    
    while (j < rightArr.length) {
        state.array[k] = rightArr[j];
        state.colors[k] = COLORS.SORTED;
        j++;
        k++;
        
        drawArray();
        await sleep(state.stepDelay);
    }
}

// Quick sort demo
async function quickSortDemo() {
    await quickSortHelper(0, state.array.length - 1);
}

async function quickSortHelper(low, high) {
    if (low < high) {
        const pi = await partition(low, high);
        await quickSortHelper(low, pi - 1);
        await quickSortHelper(pi + 1, high);
    }
    
    if (low >= 0 && high < state.array.length) {
        for (let i = low; i <= high; i++) {
            state.colors[i] = COLORS.SORTED;
        }
        drawArray();
        await sleep(state.stepDelay);
    }
}

async function partition(low, high) {
    const pivot = state.array[high];
    state.colors[high] = COLORS.PIVOT;
    
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
        if (state.isPaused) await sleep(100);
        
        drawArray([j, high]);
        await sleep(state.stepDelay);
        
        state.comparisons++;
        updateStats();
        
        if (state.array[j] < pivot) {
            i++;
            
            [state.array[i], state.array[j]] = [state.array[j], state.array[i]];
            state.swaps++;
            updateStats();
            
            drawArray([i, j]);
            await sleep(state.stepDelay);
        }
    }
    
    [state.array[i + 1], state.array[high]] = [state.array[high], state.array[i + 1]];
    state.swaps++;
    updateStats();
    
    state.colors[high] = COLORS.UNSORTED;
    state.colors[i + 1] = COLORS.SORTED;
    
    drawArray();
    await sleep(state.stepDelay);
    
    return i + 1;
}

// Heap sort demo
async function heapSortDemo() {
    const n = state.array.length;
    
    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        await heapify(n, i);
    }
    
    // Extract elements from heap
    for (let i = n - 1; i > 0; i--) {
        if (state.isPaused) await sleep(100);
        
        [state.array[0], state.array[i]] = [state.array[i], state.array[0]];
        state.swaps++;
        updateStats();
        
        state.colors[i] = COLORS.SORTED;
        
        drawArray([0, i]);
        await sleep(state.stepDelay);
        
        await heapify(i, 0);
    }
    
    state.colors[0] = COLORS.SORTED;
    drawArray();
}

async function heapify(n, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    
    if (left < n) {
        if (state.isPaused) await sleep(100);
        
        drawArray([left, largest]);
        await sleep(state.stepDelay);
        
        state.comparisons++;
        updateStats();
        
        if (state.array[left] > state.array[largest]) {
            largest = left;
        }
    }
    
    if (right < n) {
        if (state.isPaused) await sleep(100);
        
        drawArray([right, largest]);
        await sleep(state.stepDelay);
        
        state.comparisons++;
        updateStats();
        
        if (state.array[right] > state.array[largest]) {
            largest = right;
        }
    }
    
    if (largest !== i) {
        [state.array[i], state.array[largest]] = [state.array[largest], state.array[i]];
        state.swaps++;
        updateStats();
        
        drawArray([i, largest]);
        await sleep(state.stepDelay);
        
        await heapify(n, largest);
    }
}

// Initialize on load
window.addEventListener('DOMContentLoaded', init);
