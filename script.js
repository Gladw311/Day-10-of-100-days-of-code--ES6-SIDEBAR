<script>
        // ES6 logic
        const init = () => {
            lucide.createIcons();
            
            const dropdowns = document.querySelectorAll('.dropdown');

            dropdowns.forEach(dd => {
                const btn = dd.querySelector('.drop-btn');
                btn.onclick = () => {
                    // Close others
                    dropdowns.forEach(other => {
                        if(other !== dd) other.classList.remove('active');
                    });
                    // Toggle current
                    dd.classList.toggle('active');
                };
            });
        };

        window.onload = init;
    </script>