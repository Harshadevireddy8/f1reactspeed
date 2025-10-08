    // Very simple and readable JS
    const target = document.getElementById('target');
    const message = document.getElementById('message');
    const startBtn = document.getElementById('startBtn');
    const resetBtn = document.getElementById('resetBtn');
    const lastEl = document.getElementById('last');
    const avgEl = document.getElementById('avg');
    const timesList = document.getElementById('timesList');

    let waiting = false;       // waiting for green
    let goTime = 0;            // timestamp when green shown
    let timeoutId = null;      // random wait timer
    let results = [];          // array of ms

    function randDelay(min=1000, max=3000){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

    function startTest(){
    // If already waiting, do nothing
    if (waiting) return;
    clearTimeout(timeoutId);

    // prepare
    waiting = true;
    target.classList.remove('go');
    target.classList.add('ready');
    message.textContent = 'Wait for green...';

    // random delay then show green
    timeoutId = setTimeout(() => {
    goTime = performance.now();
    target.classList.remove('ready');
    target.classList.add('go');
    message.textContent = 'GO!';
}, randDelay());
}

    function stopTest(pressedTooEarly){
    if (!waiting && !target.classList.contains('go')) return; // not running

    // pressedTooEarly true: user clicked before green
    if (pressedTooEarly){
    clearTimeout(timeoutId);
    waiting = false;
    target.classList.remove('ready');
    message.textContent = 'Too soon! Press Start to try again.';
    return;
}

    // normal reaction
    const elapsed = Math.round(performance.now() - goTime);
    results.unshift(elapsed);
    if (results.length > 5) results.pop();

    lastEl.textContent = elapsed;
    avgEl.textContent = Math.round(results.reduce((a,b)=>a+b,0)/results.length);
    renderTimes();

    waiting = false;
    target.classList.remove('go');
    message.textContent = 'Click or press Space to start';
}

    function renderTimes(){
    timesList.innerHTML = '';
    results.forEach(r => {
    const c = document.createElement('div');
    c.className = 'chip';
    c.textContent = r + ' ms';
    timesList.appendChild(c);
});
}

    function resetAll(){
    clearTimeout(timeoutId);
    waiting = false;
    results = [];
    lastEl.textContent = '—';
    avgEl.textContent = '—';
    timesList.innerHTML = '';
    target.classList.remove('ready','go');
    message.textContent = 'Click or press Space to start';
}

    // Click or key handlers
    target.addEventListener('click', () => {
    // If green: record
    if (target.classList.contains('go')){
    stopTest(false);
} else if (target.classList.contains('ready')){
    // clicked too early
    stopTest(true);
} else {
    // not started: start
    startTest();
}
});

    // keyboard: space to start / stop
    document.addEventListener('keydown', (e) => {
    if (e.code === 'Space'){
    e.preventDefault();
    if (target.classList.contains('go')){
    stopTest(false);
} else if (target.classList.contains('ready')){
    stopTest(true);
} else {
    startTest();
}
}
});

    // buttons
    startBtn.addEventListener('click', startTest);
    resetBtn.addEventListener('click', resetAll);

    // make target focusable so keyboard works on it
    target.addEventListener('keydown', (e) => {
    if (e.code === 'Space') e.preventDefault();
});

