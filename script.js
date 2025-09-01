function changeText() {
    const intro = document.getElementById('intro');
    const messages = [
        '웹 개발은 정말 재미있어요!',
        'JavaScript로 상호작용을 만들 수 있습니다.',
        'GitHub Pages로 무료 호스팅이 가능해요!',
        '계속 공부하면 더 멋진 것을 만들 수 있어요!'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    intro.textContent = randomMessage;
}
function showIntro(){
    const intro = document.getElementById('intro');
    intro.textContent = '안녕하세요. 저는 웹 개발을 공부하는 디지털미디어학과 22학번 고경문입니다.';
    hasExecuted = true;
}
function showLanguages(){
    const langs = document.getElementById('langs');
    if(langs.children.length > 0){
        return;
    }
    const texts = [
        'C',
        'C++',
        'JAVA',
        'PYTHON'
    ];
    
    texts.forEach(text =>{
        const listItem = document.createElement('list');
        listItem.textContent = `• ${text}\n`;
        langs.appendChild(listItem);
    });
}

// 페이지 로드 시 환영 메시지
window.addEventListener('load', () => {
    console.log('웹사이트가 성공적으로 로드되었습니다!');
});