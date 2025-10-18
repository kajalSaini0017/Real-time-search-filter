 const users = [
            {
                name: "amisha rathor",
                pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK67EVSsDeMrdLz3jaYqlPxMmgoNfXVlRiEnvjrx-pFpvgm4XLtkzPECfTu_OvZjgXQug&usqp=CAU",
                bio: "silent chos in a loud world not for everyone"
            },
            {
                name: "kiara mehta",
                pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNCgK-P2pNmdW8DzGt4e0fhvovMh405liWL6LeU9MOqzzGCcugfbC2LEobmIVIg5YU4XA&usqp=CAU",
                bio: "main character energy coffee > everthing"
            },
            {
                name: "amisha oberoi",
                pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm2-IiCQnnEHH1dk5HN2K60xrv8Wyu8VRW7Q&s",
                bio: "walking through dreams in doc martens late night thinker"
            },
            {
                name: "ojin oklawa",
                pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbBGt5V1uapdKaaZ4KZTqw7RqOnESPd1L3Ir33cQxL1QlHNTwn1fr-oVkbMP1Cn1OENek&usqp=CAU",
                bio: "too glam to give a damn filter free soul"
            },
            {
                name: "diya bansal",
                pic: "https://media.gettyimages.com/id/992246276/photo/picture-of-a-peacock-at-the-rosy-walter-zoo-located-inside-el-picacho-national-park-in.jpg?s=612x612&w=gi&k=20&c=SaHe038K5y5MnCk7psvn-RyVYPU6gupglokZzVPyI1A=",
                bio: "a little chaos a lot of art just vibes"
            },
            {
                name: "tanay rawat",
                pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTkMVHsZp9ctB0wKwPEuH3xQtt46DLOLLY1TRyPdx6q8L_esW3wYcaVqauOXPRSwdDkcw&usqp=CAU",
                bio: "don't text, just vibe soft heart, sharp mind"
            },
            {
                name: "mohit chhabra",
                pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwiVqpNd0zv349lznWpZI0-KKoEyp-sFiA_g&s",
                bio: "aesthetic overload living in lowercase"
            }
        ];
        let cards=document.querySelector(".cards");
        let search=document.querySelector(".inp");
        function displaycards(user){
            cards.innerHTML="";
            user.forEach(obj => {
                const card=document.createElement("div");
                card.classList.add("card");
                const img=document.createElement("img");
                img.src=obj.pic;

                const content=document.createElement("div");
                content.classList.add("content");

                const heading=document.createElement("h3")
                heading.textContent=obj.name;

                const para=document.createElement("p");
                para.textContent=obj.bio;

                content.append(heading);
                content.append(para);
                card.append(img)
                card.append(content);

                cards.append(card)

            });
        }
        displaycards(users);
        
        search.addEventListener("input",function(){
            let inp=search.value.toLowerCase();
            let filtered=users.filter(user => user.name.toLowerCase().includes(inp));
            displaycards(filtered)
        })