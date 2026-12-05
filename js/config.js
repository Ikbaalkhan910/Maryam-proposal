/* ===== EDIT ME: everything personal lives here. Paths are relative to the project root. ===== */
window.CFG={
  music:"",                                   // e.g. "assets/audio/song.mp3" (plays only after a tap; "" hides the player)
  flowerScene:"assets/flowers/lily.html",     // save your Lily Point-Lines file at this path
  herPhotos:["assets/photos/maryam1.jpg","assets/photos/maryam2.jpg","assets/photos/maryam3.jpg"], // first one becomes the dot portrait
  myPhoto:"assets/photos/tauqeer.jpg",
  couplePhoto:"assets/photos/family.jpg",     // your photo with Maryam + the imagined baby girl
  stages:["Birth","Baby","First steps","Childhood","School years","Teenage years","Adulthood","Career & achievements","Old age"],
  // 9 imagined children. Change name/hue and write each stage. This is a dream, not a prediction.
  children:["Curious, always asking why","Gentle, notices everyone's mood","Playful, fills the house with laughter","A quiet dreamer with a notebook of ideas","Brave and adventurous","Creative, always drawing or singing","Thoughtful beyond their years","Energetic, never stops moving","Calm, kind, a natural peacemaker"].map((t,i)=>({name:"[Add name]",trait:t,hue:i*40,
    images:null, /* after AI generation: {card:"assets/children/c1.jpg",stages:["assets/children/c1-0.jpg",...9 paths]} */
    stages:null  /* or an array of 9 strings to write each life story yourself */})),
  // Our Story pages. Edit every paragraph. Add photo:"assets/photos/x.jpg" to any page.
  story:[
    {t:"The day our paths crossed",x:"The first thing I noticed was your kind nature, how you asked me whether I had eaten or not.",photo:"assets/photos/s2.jpg"},
    {t:"How I first approached you",x:"It started on Roblox. I thought about you for a while before I finally sent that first message.",photo:"assets/photos/s1.jpg"},
    {t:"The conversations that followed",x:"You noticed when I'd been offline and asked how I was. Somewhere in those talks, the hours disappeared.",photo:"assets/photos/s3.jpg"},
    {t:"Your smile",x:"Your smile became one of my favorite things.",photo:"assets/photos/s4.jpg"},
    {t:"The little things you do",x:"Caring for me, looking out for me when no one did.",photo:"assets/photos/s5.jpg"},
    {t:"Memories I never want to forget",x:"Your childish side makes me happy. It makes me think you feel safe around me.",photo:"assets/photos/s6.jpg"},
    {t:"How you became important to me",x:"The way you ask me to play games, and laugh with me, never at me.",photo:"assets/photos/s7.jpg"},
    {t:"What I hope our future holds",x:"I hope our future is bright like the sun, where we forget past trauma, heal, and become each other's strength.",photo:"assets/photos/couple.jpg"}
  ],
  scenes:["I don't dream of a perfect home. I dream of a peaceful one.","I'll wash the dishes. I'll cook with you. I'll share every little responsibility.","I want to be the person you can talk to, even on your hardest days.","I want us to grow together, support each other and make ordinary days beautiful.","I don't promise to be perfect. I promise to keep learning, listening and trying."],
  sceneMap:[[0],[1,2,3],[4,6,7],[8,5],[9]],
  promises:[["Living room","I want to be someone you can depend on."],["Kitchen","I'll help with the dishes."],["Kitchen","I'll cook with you."],["Dining table","I'll share the responsibilities."],["Living room","I'll listen when something is bothering you."],["Study","I'll respect your dreams."],["Living room","I'll support you when life gets difficult."],["Dining table","I won't expect you to carry everything alone."],["Garden","I want us to grow together."],["Home","I want our home to feel peaceful, safe and full of laughter."]],
  letter:"Maryam,\n\n[Write your final letter here. Say it the way you'd say it to her.]\n\nWith all my heart,\nTauqeer"
};
