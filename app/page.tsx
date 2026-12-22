import Image from "next/image";
import { socialLinks } from "./config";
import VideoYoutube from "./components/videocom";
import Link from "next/link";
import AlertDialogGetContact from "./components/alertdialoguecomp"


export default function Page() {

  return (
    <section>
      <a href={socialLinks.twitter} target="_blank">
        <Image
          src="/hunter-cv.png"
          alt="Profile photo"
          className="rounded-full bg-gray-100 block lg:mt-5 mt-0 lg:mb-5 mb-10 mx-auto sm:float-right sm:ml-5 sm:mb-5 grayscale hover:grayscale-0"
          unoptimized
          width={160}
          height={160}
          priority
        />
      </a>
      

    
      <div className="prose prose-neutral dark:prose-invert">
<section className="text-wrap" id="eng">
          <Link className=" p-1 no-underline bg-emerald-400 dark:bg-blue-500" href="#russ">read rus</Link>

         
      <div>
      
<h3 className="mb-8 tracking-tight">
  Hi, I'm Ivan Goncharov!
</h3>

I develop server-side applications in Python and specialize in building REST APIs for businesses.  
I have experience in commercial development and have worked on projects focused on backend system design and optimization, as well as infrastructure tasks.<br/>

<pre className="prose prose-neutral dark:prose-invert p-4 text-wrap ">
My main stack: <br/>
Python, FastAPI, Docker, MQ, <br/>
Relational Databases, SQLAlchemy. <br/>
Strong understanding of web application architecture <br/>
Work with databases, set up environments and deployment processes. <br/>
I have experience working with LLMs <br/> 
Ollama, LangChain, OpenAI <br/>
RAG / Function Calling / Completions. <br/>
<p>I also develop <Link href="https://t.me/ewanG808" className=" p-1 no-underline bg-emerald-400 dark:bg-blue-500">frontend</Link></p> <br/>
React / Next.js / Tailwind and more.<br/>
</pre>

<p>I also have experience working with:<br/>
  - Network engineering (Mikrotik) <br/>
  - Access Control Systems (ACS) <br/>
  - CCTV Systems <br/>
  - Intrusion Detection Systems <br/>
  - Industrial Process Automation <br/>
  - Fire Alarm Systems <br/>
  
  which helps me better understand all modern technical infrastructures.<br/>
  
</p>

<p>I prefer clean, maintainable code and always strive to write it following best practices. I'm constantly learning, exploring new technologies and tools to be more effective in my work. Calm, reliable, and friendly — I can work both independently and as part of a team.</p>

<p>If you’re looking for a developer or my kind of technician, I’d be happy to contact!</p>

<pre className="prose prose-neutral dark:prose-invert text-wrap">
<h3>I build with React/Next.js and Tailwind</h3>

<p className="text-sm">This [what you're viewing] is built with <Link href="https://ivan-telepop.github.io/hidden-garden/">React / Next.js / Tailwind CSS</Link></p>
        <p>
          And so is this one   
            <Link href="https://ivan-telepop.github.io/hidden-garden/"> React / Next.js / Tailwind.</Link> <br/>
        </p>
</pre>

<p>
  English Version of my{" "}
  <Link href="https://drive.google.com/file/d/1zessmDmvAQjYcHhb5sQ6dPG9x4gqghMR/view?usp=drive_link">Curriculum Vitae (CV).</Link>
</p>

<p>
  A recommendation letter from my previous job{" "}
  <Link href="https://drive.google.com/file/d/1vmkdQpL6pjxc5wKelzC72vWGGa8ISG59/view?usp=drive_link">can be found here.</Link>.
</p>





<p>
  If you need access to my{" "}
  <Link href="https://github.com/ivan-telepop" target="_blank">
    GitHub repository
  </Link>
  .
</p>

<p>
          Telegram Channel {" "}
          <Link href="https://t.me/yaprogrammerTrue" target="_blank">
          coding and tech.
          </Link>
        
</p>


<hr/>
        <p className="text-sm">Electronic<Link href="https://www.beatport.com/artist/ivan-stereotekk/394712?srsltid=AfmBOopvGWILHl4jCFXtisaIioeAO8oVlLeYfrO93EezsY_yxMHWGARO"> music.</Link></p>
        <p>
          Music & Video    
            <Link href="https://www.youtube.com/@Ivan_Stereotekk"> on YouTube.</Link> <br/>
          

        </p>


<pre>
<AlertDialogGetContact/>
</pre>

<hr/>
</div>
</section>
<hr/>
<section id="russ">
<Link className=" p-1 no-underline bg-emerald-400 dark:bg-blue-500" href="#eng">read eng</Link>
<h3 className="mb-8 tracking-tight">
        Привет, я Иван Гончаров!
</h3>
<p>
  Друзья, в настоящий момент я ищу себе вакансию (или частичную занятость) бекенд разработчика или сетевого инженера с навыками инженера слаботочных систем и автоматизации на производствах ! 
  <p>Буду благодарен за вашу протекцию, передачу информации обо мне, и любую помощю в поиске мне занятости.</p>
</p>
<pre className="prose prose-neutral dark:prose-invert text-wrap">
- Выполню заказ на разработку любого ПО для организаций (аутсорс или ГПХ): <br/>
- Возьму на обслуживание или создам оптимальную сетевую инфраструктуру для работы компании <br/>
- Разработка сервисов, программ <br/>
- ЛВС сети <br/> 
- Видеонаблюдение <br/>
- Обслуживание слаботочного оборудования <br/>
- Автоматизация технологических процессов <br/>

</pre>
<p>
Вы находитесь на моей странице, в моем личном блоге. Я программист с опытом работы в разных технологичных сферах, и у меня есть хобби я пишу музыку. 
</p>
<p>Я продолжаю жить и работать, учится, а эта страница в какой то мере отражает мою персональную динамику.</p>
<p>
В течении жизни занимался разным, но в целом все про технологии, Computer Science, и разную электронику. Работал в проектах, решая задачи по построению и оптимизации backend-систем для бизнеса и инфраструктуры, настраивал и поддерживал сети в нескольких компаниях.
</p>







<pre className="prose prose-neutral dark:prose-invert text-wrap">
Мой основной стек: <br/>
Python, FastAPI, Django, Docker<br/>
Relational Databases, SQLAlchemy. <br/>
Одно из основных моих приемуществ я увлечен своим делом 
и постоянно изучаю технологические новинки и хорошо разбираюсь 
в Open Source & технологиях.  <br/>
 <br/>
OpenCV, LLM <br/> 
Ollama, LangChain, OpenAI <br/>
RAG / Function Calling / Completions. <br/>
<p>Frontend приложения,<Link href="https://ivan-telepop.github.io/photos" className=" p-1 no-underline bg-emerald-400 dark:bg-blue-500">web интерфейсы.</Link></p> 
React / Next.js / Tailwind и др.<br/>

 <br/>
 <br/>
В прошлом очень существенный и важный опыт работы в моей практике с <br/>
- слаботочным оборудованием <br/>
- видеонаблюдение <br/>
- Компьютерные сети <br/>
- слаботочное оборудование <br/>
- автоматизация производственных процессов <br/>
Все это дает возможность шире смотреть на построение систем и перспективы их использования. <br/>

</pre>

<p>Предпочитаю чистый, поддерживаемый код и всегда стараюсь писать его с учетом лучших практик. Учусь и сейчас, 
изучаю новые технологии и инструменты, чтобы быть эффективнее в работе. Спокойный, исполнительный, 
дружелюбный – умею работать как самостоятельно, так и в команде. 
В то же время скромен, уважаю чужую точку зрения, личное пространство.
</p>
<p>Буду рад если по достоинству оцените мои навыки !</p>


<pre className="text-wrap prose prose-neutral dark:prose-invert">
<p>
  
<p>Книги которые повлияли:</p>

<p>- «Компьютерные сети» (Computer Networks). Эндрю Таненбаум</p>

<p>- Essential SQLAlchemy (O'Relly)</p>

<p>- «Грокаем алгоритмы» (структуры данных и алгоритмы)</p>

<p>- «Совершенный код» (о культуре разработки)</p>

<p>- «Использование Docker» (O'Reilly)</p>

<p>- «Kafka. Потоковая обработка данных» (O'Reilly)</p>

<p>- «Python. К вершинам мастерства» (O'Reilly)</p>

<p>- "Паттерны проектирования" (O'Relly)</p>

<p>И другие интересные книги и документация...</p>

</p>

</pre>


        <p>
          Если у вас возникла необходимость ознакомится с моим опытом, то по этой ссылке вы найдете мое{" "}
          <Link href="https://drive.google.com/file/d/17vm9zorGdObLRW0dynrCl2_500Ienksz/view?usp=drive_link">РЕЗЮМЕ</Link>.
        </p>
        <p>
          Рекомендация с места работы{" "}
          <Link href="https://drive.google.com/file/d/1dZOx6UuyCLEF5ylc635VzaRzFWym4uOG/view?usp=drive_link">в этом письме.</Link>.
        </p>


        <p>
          English Version of my {" "}
          <Link href="https://drive.google.com/file/d/1zessmDmvAQjYcHhb5sQ6dPG9x4gqghMR/view?usp=sharing">Curriculum Vitae (CV).</Link>.
        </p>
        <p>
          Если вам понадобится мой репозиторий в{" "}
          <Link href="https://github.com/ivan-telepop" target="_blank">
            GitHub
          </Link>
          .
        </p>

        <p>
          Канал в тележке {" "}
          <Link href="https://t.me/yaprogrammerTrue" target="_blank">
            про код и вообще.
          </Link>
          .
        </p>

        <hr/>




        </section>
    

      <pre>
      <AlertDialogGetContact/>
      </pre>  
      </div>


      {/* <VideoYoutube></VideoYoutube> */}
<pre className="prose prose-neutral dark:prose-invert text-wrap">
<h3>Этот сайт разработан на React/Next.js и Tailwind </h3>
<p className="text-sm">Этот [вы смотрите] написан на <Link href="https://ivan-telepop.github.io/hidden-garden/"> React / Next.js / Tailwind CSS</Link></p>
        <p>
          Этот тоже написан на   
            <Link href="https://ivan-telepop.github.io/hidden-garden/"> React / Next.js / Tailwind.</Link> <br/>

        </p>
</pre>

<div>
  <br/>
  <br/>
  <br/>
  <pre className="text-wrap">
    <i className="text-sm from-slate-500 pt-20">Буду рад сотрудничеству. <br/>Разработаю для вас и вашего бизнеса что нибудь очень полезное!<br/>
     <Link href='https://t.me/yaprogrammertrue'>Kанал в телеграм в котором собираю информацию про то что самому интереснов сфере IT.</Link></i>
  </pre>
</div>


    </section>
    
  );
}
