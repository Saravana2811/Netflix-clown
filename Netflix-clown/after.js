 const showData = {
           
            "new1": {
                title: "Love Today",
                image: "today.jpg",
                genre: "Comedy | Romance | Drama",
                rating: "U/A 16+",
                release: "2022",
                cast: "Pradeep Ranganathan, Ivana, Raveena Ravi",
                synopsis: "A couple is forced to swap phones for a day by the girl's father, leading to hilarious and dramatic consequences."
            },
            "new2": {
                title: "Leo",
                image: "leo.jpeg",
                genre: "Comedy | Romance | Drama",
                rating: "U/A 16+",
                release: "2022",
                cast: "Pradeep Ranganathan, Ivana, Raveena Ravi",
                synopsis: "A couple is forced to swap phones for a day by the girl's father, leading to hilarious and dramatic consequences."
            },
            "new3": {
                title: "Amaran",
                image: "amaran.jpg",
                genre: "Comedy | Romance | Drama",
                rating: "U/A 16+",
                release: "2022",
                cast: "Pradeep Ranganathan, Ivana, Raveena Ravi",
                synopsis: "A couple is forced to swap phones for a day by the girl's father, leading to hilarious and dramatic consequences."
            },
            "new4": {
                title: "Retro",
                image: "retro.jpeg",
                genre: "Comedy | Romance | Drama",
                rating: "U/A 16+",
                release: "2022",
                cast: "Pradeep Ranganathan, Ivana, Raveena Ravi",
                synopsis: "A couple is forced to swap phones for a day by the girl's father, leading to hilarious and dramatic consequences."
            },
            "new5": {
                title: "Good Bad Ugly",
                image: "good.jpeg",
                genre: "Comedy | Romance | Drama",
                rating: "U/A 16+",
                release: "2022",
                cast: "Pradeep Ranganathan, Ivana, Raveena Ravi",
                synopsis: "A couple is forced to swap phones for a day by the girl's father, leading to hilarious and dramatic consequences."
            },
            "new6": {
                title: "Animal",
                image: "today.jpg",
                genre: "Comedy | Romance | Drama",
                rating: "U/A 16+",
                release: "2022",
                cast: "Pradeep Ranganathan, Ivana, Raveena Ravi",
                synopsis: "A couple is forced to swap phones for a day by the girl's father, leading to hilarious and dramatic consequences."
            },
            "new7": {
                title: "Love Today",
                image: "today.jpg",
                genre: "Comedy | Romance | Drama",
                rating: "U/A 16+",
                release: "2022",
                cast: "Pradeep Ranganathan, Ivana, Raveena Ravi",
                synopsis: "A couple is forced to swap phones for a day by the girl's father, leading to hilarious and dramatic consequences."
            },
            "new8 ": {
                title: "Love Today",
                image: "today.jpg",
                genre: "Comedy | Romance | Drama",
                rating: "U/A 16+",
                release: "2022",
                cast: "Pradeep Ranganathan, Ivana, Raveena Ravi",
                synopsis: "A couple is forced to swap phones for a day by the girl's father, leading to hilarious and dramatic consequences."
            },
            "new9": {
                title: "Love Today",
                image: "today.jpg",
                genre: "Comedy | Romance | Drama",
                rating: "U/A 16+",
                release: "2022",
                cast: "Pradeep Ranganathan, Ivana, Raveena Ravi",
                synopsis: "A couple is forced to swap phones for a day by the girl's father, leading to hilarious and dramatic consequences."
            },
            "new10": {
                title: "Love Today",
                image: "today.jpg",
                genre: "Comedy | Romance | Drama",
                rating: "U/A 16+",
                release: "2022",
                cast: "Pradeep Ranganathan, Ivana, Raveena Ravi",
                synopsis: "A couple is forced to swap phones for a day by the girl's father, leading to hilarious and dramatic consequences."
            },
            "new11": {
                title: "Love Today",
                image: "today.jpg",
                genre: "Comedy | Romance | Drama",
                rating: "U/A 16+",
                release: "2022",
                cast: "Pradeep Ranganathan, Ivana, Raveena Ravi",
                synopsis: "A couple is forced to swap phones for a day by the girl's father, leading to hilarious and dramatic consequences."
            },
            "new12": {
                title: "Love Today",
                image: "today.jpg",
                genre: "Comedy | Romance | Drama",
                rating: "U/A 16+",
                release: "2022",
                cast: "Pradeep Ranganathan, Ivana, Raveena Ravi",
                synopsis: "A couple is forced to swap phones for a day by the girl's father, leading to hilarious and dramatic consequences."
            },
            "new13": {
                title: "Love Today",
                image: "today.jpg",
                genre: "Comedy | Romance | Drama",
                rating: "U/A 16+",
                release: "2022",
                cast: "Pradeep Ranganathan, Ivana, Raveena Ravi",
                synopsis: "A couple is forced to swap phones for a day by the girl's father, leading to hilarious and dramatic consequences."
            },
            "series1": {
                title: "Alice in Borderland",
                image: "alice.jpeg",
                genre: "Sci-Fi | Thriller | Drama",
                rating: "TV-MA",
                release: "2020",
                cast: "Kento Yamazaki, Tao Tsuchiya",
                synopsis: "An aimless gamer and his friends find themselves in a parallel Tokyo where they must compete in dangerous games to survive."
            },
            "original1": {
                title: "Friday Night Plan",
                image: "frd.jpg",
                genre: "Comedy | Drama",
                rating: "TV-14",
                release: "2023",
                cast: "Babil Khan, Amrith Jayan",
                synopsis: "Two brothers sneak out to attend a party while their mother is away, leading to a night of unexpected adventures."
            },
            "slide1": {
                title: "Dead to Me",
                image: "file:///e:/Projects/1.Netflix/dead.jpg",
                genre: "Comedy | Drama | Mystery",
                rating: "TV-MA",
                release: "2019",
                cast: "Christina Applegate, Linda Cardellini",
                synopsis: "A hotheaded widow searching for the hit-and-run driver who mowed down her husband befriends an eccentric optimist who isn't quite what she seems."
            }
            // Add more show data as needed
        };

        // Modal elements
        const modal = document.getElementById('detailsModal');
        const modalTitle = document.getElementById('modal-title');
        const modalPoster = document.getElementById('modal-poster');
        const modalGenre = document.getElementById('modal-genre');
        const modalRating = document.getElementById('modal-rating');
        const modalRelease = document.getElementById('modal-release');
        const modalCast = document.getElementById('modal-cast');
        const modalSynopsis = document.getElementById('modal-synopsis');
        const playButton = document.getElementById('play-button');
        const closeBtn = document.querySelector('.close-btn');

         playButton.addEventListener('click', () => {
            const showId = modal.getAttribute('data-show-id');
            // Map showId to official URLs
            const showLinks = {
                "new1": "https://www.netflix.com/title/81611053",
                "series1": "https://www.netflix.com/title/80200575",
                "original1": "https://www.netflix.com/title/81611053",
                "slide1": "https://www.netflix.com/title/80219707"
                // Add more mappings as needed
            };
            const url = showLinks[showId];
            if (url) {
                window.open(url, '_blank');
            } else {
                alert('Official website not available for this show.');
            }
        });
        // Add click event to all Watch Now buttons
        document.querySelectorAll('.hover-button, .watch-now-btn').forEach(button => {
            button.addEventListener('click', function() {
                const showId = this.getAttribute('data-show');
                const showInfo = showData[showId];
                
                if (showInfo) {
                    modalTitle.textContent = showInfo.title;
                    modalPoster.src = showInfo.image;
                    modalGenre.innerHTML = `<strong>Genre:</strong> ${showInfo.genre}`;
                    modalRating.innerHTML = `<strong>Rating:</strong> ${showInfo.rating}`;
                    modalRelease.innerHTML = `<strong>Release Date:</strong> ${showInfo.release}`;
                    modalCast.innerHTML = `<strong>Cast:</strong> ${showInfo.cast}`;
                    modalSynopsis.innerHTML = `<strong>Synopsis:</strong> ${showInfo.synopsis}`;
                    modal.setAttribute('data-show-id', showId); 
                    modal.style.display = 'flex';
                }
            });
        });

        // Close modal
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        // Close modal when clicking outside
        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
