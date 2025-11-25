const reels = [
  {
    username: "john_doe",
    likeCount: 15400,
    caption: "Living the moment 🌿✨",
    video: "video/mp2.mp4",
    userProfile: "images/user1.jpg",
    shareCount: 320,
    isFollowed: false
  },
  {
    username: "travel_girl",
    likeCount: 48200,
    caption: "The mountains were unreal 🏔️🔥",
    video: "video/mp3.mp4",
    userProfile: "images/user2.jpg",
    shareCount: 410,
    isFollowed: true
  },
  {
    username: "tech_blog",
    likeCount: 9200,
    caption: "AI is taking over 🤖⚡",
    video: "video/mp4.mp4",
    userProfile: "images/user3.jpg",
    shareCount: 120,
    isFollowed: false
  },
  {
    username: "foodie_vibes",
    likeCount: 30200,
    caption: "Best pasta I've ever tried 🍝🤤",
 video: "video/mp2.mp4",
     userProfile: "images/user4.jpg",
    shareCount: 530,
    isFollowed: true
  },
  {
    username: "fitness_pro",
    likeCount: 40210,
    caption: "Train hard or go home 💪🔥",
    video: "video/mp3.mp4",
    userProfile: "images/user5.jpg",
    shareCount: 670,
    isFollowed: true
  },
  {
    username: "petlover",
    likeCount: 79000,
    caption: "My baby 🐶❤️",
    video: "video/mp3.mp4",
    userProfile: "images/user6.jpg",
    shareCount: 980,
    isFollowed: false
  },
  {
    username: "music_beat",
    likeCount: 61050,
    caption: "Beat drop coming 🎧🔥",
 video: "video/mp2.mp4",
     userProfile: "images/user7.jpg",
    shareCount: 720,
    isFollowed: true
  },
  {
    username: "coding_mind",
    likeCount: 15400,
    caption: "JavaScript never sleeps 💻☕",
    video: "video/mp4.mp4",
    userProfile: "images/user8.jpg",
    shareCount: 260,
    isFollowed: false
  },
  {
    username: "fashion_queen",
    likeCount: 94500,
    caption: "Night city vibes ✨",
    video: "video/mp4.mp4",
    userProfile: "images/user9.jpg",
    shareCount: 1150,
    isFollowed: true
  },
  {
    username: "skaterboy",
    likeCount: 28950,
    caption: "Skate fast, live wild 🛹🔥",
 video: "video/mp2.mp4",
     userProfile: "images/user10.jpg",
    shareCount: 530,
    isFollowed: false
  }
];
var sum=''

reels.forEach(function(elem){
  sum=sum+`      <div class="reel">
                    <video autoplay loop muted src="${elem.video}"></video>
                    
                    <div class="bottom">
                        <div class="user">
                            <img src="${elem.userProfile}" alt="">
                            <h4>${elem.username} </h4>

                            <button>follow</button>
                        </div>
                         <h3>${elem.caption}</h3>
                    </div>
                    <div class="right">
                        <div class="like">
                            <h4 claas="like-icon icon "><i class="ri-heart-line"></i></h4>
                            <h6>${elem.likeCount}</h6>
                        </div>
                         <div class="comment">
                            <h4 claas="comment-icon icon"><i class="ri-chat-3-line"></i></h4>
                            <h6>${elem.shareCount}</h6>
                        </div>
                         <div class="share">
                            <h4 claas="share- icon"><i class="ri-share-forward-line"></i></h4>
                            <h6>66</h6>
                        </div>
                        <div class="menu">
                            <h4 claas="menu-icon icon"><i class="ri-more-2-line"></i></h4>
                        </div>

                    </div>
                   
                </div>`
             
})
var allreels=document.querySelector('.all-reels')
allreels.innerHTML=sum;