function about(){
    document.getElementById("details").innerHTML=
   ` <div class="info">
            <h1 style="font-size: 50px; margin-bottom:30px; color:rgba(110, 112, 175, 1)">ABOUT ME</h1>

            <h3 style="font-size: 30px; margin-bottom:20px; color:rgba(110, 112, 175, 1)">
                I am a Developer who blends expertise with industry know-how to guide your
                next property development
            </h3>
            <br>

            <h4> I am J V Karthikeyan. <br>
            Data Engineer Aspirant<p>
                    A student from Bannari Amman Institute of Technology ,Sathymangalam pursuing B.Tech Artificial Intelligence and Data Science<br>
                    <br>
                    I am passionate about data and its potential to drive informed decision-making.
                    I love solving technical challenges and continuously learning new skills to stay updated with the latest trends in data engineering.<br>
                </h4>
                <br>
                <br>
            <a href="Karthi_Keyan_Data_Engineer_Resume (1).pdf" download class="btn">Dowload Resume</a>

    </div>`;        
}
function skills(){
    document.getElementById("details").innerHTML=`
    <div class ="skills-section">
        <h1 style="text-align:center ">Skills I have</h1>
        <div class="list">
        <ol>
            <li class="skill">
                <span class="skill-name">Java</span>
                <div class="progress" style="width: 80%; height: 25px;">
                <div class="progress-bar progress-bar-success progress-bar-striped active" role="progressbar" 
                aria-valuenow="70" aria-valuemin="0" aria-valuemax="100" style="width:70%">70%</div>
               </div>
            </li>
            <li class="skill">
                <span class="skill-name">C</span>
                <div class="progress" style="width: 80%; height: 25px;">
                <div class="progress-bar progress-bar-info progress-bar-striped active" role="progressbar" 
                aria-valuenow="70" aria-valuemin="0" aria-valuemax="100" style="width:60%">60%</div>
               </div>
            </li>
            <li class="skill">
                <span class="skill-name">Python</span>
                <div class="progress" style="width: 80%; height: 25px;">
                <div class="progress-bar progress-bar-danger progress-bar-striped active" role="progressbar" 
                aria-valuenow="70" aria-valuemin="0" aria-valuemax="100" style="width:40%">40%</div>
               </div>
            </li>
            <li class="skill">
                <span class="skill-name">Front End(HTML,CSS,JS)</span>
                <div class="progress" style="width: 80%; height: 25px;">
                <div class="progress-bar progress-bar-warning progress-bar-striped active" role="progressbar" 
                aria-valuenow="70" aria-valuemin="0" aria-valuemax="100" style="width:65%">65%</div>
               </div>
            </li>
        </ol>
        </div>
    </div>
    `;
}

function home(){
    document.getElementById("details").innerHTML=
    `<h1 style="text-align: center;">👋 Hii I am Karthik<br>Welcome to my portfolio</h1> 
    `;
}
function contact(){
    document.getElementById("details").innerHTML=`
    <div class="contact-section">
    <h1>Contact Me</h1>
    <div class="contact-box">
    <form>
        <label for="name">Name:</label><br>
        <input type="text" id="name" name="name" required><br><br>
        <label for="email">Email:</label><br>
        <input type="email" id="email" name="email" required><br><br>
        <label for="message">Message:</label><br>
        <textarea id="message" name="message" required></textarea><br><br>
        <button type="submit" class="btn" onclick="sendEmail() id="submited">Submit</button>
    </form>
    </div>
    </div>
    <h3 style="text-align: center; color:rgba(40, 110, 74, 1)"> These are my social media Handles </h3>
                <ul class="socials">
                    <li class="media"><a href="https://www.linkedin.com/in/karthikeyan-j-v-81b650310/" target="_blank" ><img src="icons8-linkedin-50.png" alt="linkedin" style="width: 50px; height: 50px; margin-top:15px" ></a></li>
                    <li class="media"><a href="https://github.com/Karthikjv27" target="_blank"><img src="icons8-github-logo-50.png" alt="github" style="width: 50px; height: 50px;"></a></li>
                    <li class="media"><a href="https://leetcode.com/u/karthik_jv_27/" target="_blank"><img src="icons8-leetcode-24.png" alt="Leetcode" style="width: 50px; height: 50px;"></a></li>
                </ul>
    `;
}

function sendEmail(){
    const name=document.getElementById("name").value;
    const email=document.getElementById("email").value;
    const message=document.getElementById("message").value;
    if(!name || !email || !message){
        alert("Please fill all the fields");
        return
    }
    if(name && email && message){
        alert("Thank you" + " " + name + " for reaching out. I will get back to you soon!");
        return;
    }
    const subject="Portfolio Contact Form Submission";
    const body=encodeURIComponent(`From:${name}\nEmail:${email}\n\nMessage:\n${message}`);
    window.location.href=`"mailto:karthikeyan50506012@gmail.com?subject=${subject}&body=${body}"`;
}