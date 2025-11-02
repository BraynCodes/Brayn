// Smooth horizontal gallery controls
(function(){
    'use strict';
    function clamp(v,a,b){return Math.max(a,Math.min(b,v));}

    document.addEventListener('DOMContentLoaded', function(){
        var wrapper = document.querySelector('.projects-scroll-wrapper');
        if(!wrapper) return;

        var leftBtn = document.querySelector('.project-scroll-btn.left');
        var rightBtn = document.querySelector('.project-scroll-btn.right');
        var cards = wrapper.querySelectorAll('.project-card-horizontal');
        if(cards.length===0) return;

        // card width including gap (approx)
        function getCardStride(){
            var style = getComputedStyle(cards[0]);
            var gap = parseFloat(getComputedStyle(wrapper).gap || 24);
            return cards[0].offsetWidth + gap;
        }

        // Smooth scroll by stride pixels
        function scrollByStride(direction){
            var stride = getCardStride();
            var target = wrapper.scrollLeft + direction * stride;
            target = clamp(target, 0, wrapper.scrollWidth - wrapper.clientWidth);
            wrapper.scrollTo({ left: target, behavior: 'smooth' });
        }

        if(leftBtn){ leftBtn.addEventListener('click', function(){ scrollByStride(-1); }); }
        if(rightBtn){ rightBtn.addEventListener('click', function(){ scrollByStride(1); }); }

        // Improve wheel -> horizontal scroll
        wrapper.addEventListener('wheel', function(e){
            if(Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // let x-delta pass
            e.preventDefault();
            wrapper.scrollLeft += e.deltaY * 1.5; // smooth multiplier
        }, { passive: false });

        // Snap to nearest card after scroll end
        var isScrolling, lastPos;
        function snapToNearest(){
            var stride = getCardStride();
            var index = Math.round(wrapper.scrollLeft / stride);
            index = clamp(index, 0, cards.length-1);
            var target = index * stride;
            wrapper.scrollTo({ left: target, behavior: 'smooth' });
        }

        wrapper.addEventListener('scroll', function(){
            window.clearTimeout(isScrolling);
            isScrolling = window.setTimeout(snapToNearest, 150);
        });

        // Touch swipe enhancement: allow dragging with momentum
        var isDown=false, startX, scrollStart;
        wrapper.addEventListener('pointerdown', function(e){
            isDown=true; wrapper.style.scrollBehavior='auto'; startX=e.pageX; scrollStart=wrapper.scrollLeft; wrapper.setPointerCapture(e.pointerId);
        });
        wrapper.addEventListener('pointermove', function(e){ if(!isDown) return; var dx = startX - e.pageX; wrapper.scrollLeft = scrollStart + dx; });
        wrapper.addEventListener('pointerup', function(e){ if(!isDown) return; isDown=false; wrapper.releasePointerCapture(e.pointerId); wrapper.style.scrollBehavior='smooth'; snapToNearest(); });
        wrapper.addEventListener('pointercancel', function(e){ if(!isDown) return; isDown=false; wrapper.releasePointerCapture(e.pointerId); wrapper.style.scrollBehavior='smooth'; snapToNearest(); });

        // Keyboard arrow support when wrapper focused
        wrapper.tabIndex = 0;
        wrapper.addEventListener('keydown', function(e){ if(e.key==='ArrowRight'){ e.preventDefault(); scrollByStride(1); } else if(e.key==='ArrowLeft'){ e.preventDefault(); scrollByStride(-1); } });
    });
})();
