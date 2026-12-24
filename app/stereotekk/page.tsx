import React from "react";
import type { Metadata } from "next";
import { ImageGrid } from "app/components/image-grid";
import Link from "next/link";
import Image from "next/image";
import AlertDialogGetContact from "app/components/alertdialoguecomp";

export const metadata: Metadata = {
  title: "Photos",
  description: "My Photos",
};

export default function Ivan() {
  return (
<div>
            <Image
                src="/smm-man.png"
                alt="Profile photo"
                className="rounded-md bg-gray-100 block lg:mt-5 mt-0 lg:mb-5 mb-10 mx-auto sm:float-right sm:ml-5 sm:mb-5 grayscale hover:grayscale-0"
                unoptimized
                width={260}
                height={260}
                priority
              />

<section id="eng">
<Link className=" p-1 no-underline bg-emerald-400 dark:bg-blue-500" href="#russ">Русская версия</Link>
 <pre className="prose prose-neutral dark:prose-invert text-wrap">
<h2>Ivan Stereotekk</h2>is the brainchild of Ivan Goncharov, a composer and producer whose work blends house, techno, 
and experimental sounds. Starting his career as a DJ in the late 90s in Rostov-on-Don, Ivan soon became passionate about crafting his own sound. 
His debut release, Exposed Deep EP, featuring vocals by M. Bronyevich, 
came out in 2006 on SSI Rec. and was praised for its melody and depth. 
The music of Ivan Stereotekk stands out for its unique combination of harmony and groove, 
making his work highly sought-after by independent labels worldwide. He continued creating music and collaborating with labels from the UK, 
Australia, Italy, the USA, and Russia. Ivan’s passion for programming and sound synthesis technologies plays a significant role in his creative process. 
In his albums he utilized sounds synthesized through SuperCollider and FoxDot, analog instruments, and heavily modified samples. 
Each track is a sonic painting where technology and creativity merge into a cohesive story. For Ivan, 
electronic music is more than art—it’s a way to explore himself and the world through sound, crafting compositions that take the listener on an emotional journey. 
Ivan Stereotekk is music that transcends genres and borders, a reflection of modernity and bold experimentation that lingers in the memory.
</pre> 
<br/>
</section>









<hr/>
<br/>
<section className="flex flex-row ">

   <Image
                src="/studio.jpg"
                alt="studio photo"
                className="rounded-md bg-gray-100 block lg:mt-5 mt-0 lg:mb-5 mb-10 mx-auto sm:float-right sm:ml-5 sm:mb-5 grayscale hover:grayscale-0"
                unoptimized
                width={250}
                height={100}
                priority
              />
</section>


<section>
<br/>
<br/>

<pre className="prose prose-neutral dark:prose-invert p-4 text-wrap ">
  <h2>Social's</h2>
<Link href="https://soundcloud.com/ivanstereotekk">SoundCloud</Link> <br/>
<Link href="https://www.youtube.com/@Ivan_Stereotekk">YouTube</Link> <br/>
<Link href="https://www.mixcloud.com/ivanstereotekk/">MixCloud</Link> <br/>
<Link href="https://ssirecords.bandcamp.com/album/deep-silence-ssi-059">BandCamp</Link> <br/>
<Link href="https://music.apple.com/us/artist/ivan-stereotekk/834646426">Apple Music</Link><br/>
<Link href="https://share.google/XEdxfdbZdpUYNEDQ1">Google Results</Link> <br/>
<br/>
</pre>
<br/>
<br/>
<hr/>

 <div className="pb-24 prose prose-neutral dark:prose-invert ">

      <iframe 
              width="355" 
              height="200" 
              src="https://www.youtube.com/embed/GW8yU7Z7Mro?si=uB7wssDzBJhT3PjE" 
              title="Remix YouTube video player"  
              allow="accelerometer; 
              autoplay=false; 
              clipboard-write; 
              encrypted-media; 
              gyroscope; 
              picture-in-picture; 
              web-share">
        </iframe>






  <pre className="prose prose-neutral dark:prose-invert p-4 text-wrap ">
<h2>Contacts & Booking</h2>

<p className="text-sm font-mono">
          Dear friends,<br/>

            I'm currently based in Russia, and to be honest, these are not the easiest times for me, both as an artist and as an individual.<br/>

            As some of you may know, music isn't my only professional field. I also have an engineering background, 
            and I'm currently open to interesting professional opportunities, technical projects and long-term collaborations. Ideally, 
            this could lead to a new professional environment, perhaps even relocation, where I could continue developing as an engineer while 
            pursuing my passion for music and sharing it with an audience that appreciates it.

            I'm happy to consider interesting offers and welcome new contacts and conversations from anywhere in the world.

            You can find more about my professional background, experience and personal profile on this website, including my CV and other relevant information.

            Of course, I'm equally open to creative collaborations. House and techno productions, remixes, arrangements and other musical projects — 
            I'm always glad to connect with fellow artists and explore new creative directions together.<br/>

            Thank you for being here, for listening and for keeping in touch. <br/>

            With gratitude,

            Ivan Stereotekk
      </p>
    </pre>


 </div>
<AlertDialogGetContact/>

<br/>
<br/>
<br/>




</section>

<br></br>
<br></br>
<hr/>
<br/>
<br/>



  <div>

      <Image
                src="/smm-man.png"
                alt="Profile photo"
                className="rounded-md bg-gray-100 block lg:mt-5 mt-0 lg:mb-5 mb-10 mx-auto sm:float-right sm:ml-5 sm:mb-5 grayscale hover:grayscale-0"
                unoptimized
                width={260}
                height={260}
                priority
              />

          <section id="russ">
          <Link className=" p-1 no-underline bg-emerald-400 dark:bg-blue-500" href="#eng">English version</Link>
          <pre className="prose prose-neutral dark:prose-invert text-wrap">
          <h2>Ivan Stereotekk</h2>музыкальный проект Ивана Гончарова, композитора и продюсера, чьё творчество объединяет хаус, техно и экспериментальную электронную музыку.

          Начав карьеру диджея в конце 1990-х в Ростове-на-Дону, Иван вскоре увлёкся созданием собственного музыкального звучания. Его дебютный релиз — Exposed Deep EP с вокалом М. Броневича — вышел в 2006 году на лейбле SSI Rec. и получил положительные отзывы благодаря своей мелодичности и глубине.

          Музыка Ivan Stereotekk выделяется уникальным сочетанием гармонии и грува, благодаря чему его работы получили признание независимых лейблов по всему миру. Он продолжил создавать музыку и сотрудничать с лейблами из Великобритании, Австралии, Италии, США и России.

          Особую роль в творческом процессе Ивана играют его увлечение программированием и технологиями звукового синтеза. В своих альбомах он использовал звуки, созданные с помощью SuperCollider и FoxDot, аналоговые инструменты и существенно переработанные сэмплы.

          Каждый трек — это своеобразная звуковая картина, в которой технологии и творчество сливаются в единую историю.

          Для Ивана электронная музыка — нечто большее, чем искусство. Это способ исследовать себя и окружающий мир посредством звука, создавая композиции, которые отправляют слушателя в эмоциональное путешествие.

          Ivan Stereotekk — это музыка, выходящая за рамки жанров и границ, отражение современности и смелых экспериментов, оставляющих след в памяти.
          </pre> 
          <br/>
          </section>
          <pre className="prose prose-neutral dark:prose-invert p-4 text-wrap ">
          <h2>Social's</h2>
          <Link href="https://soundcloud.com/ivanstereotekk">SoundCloud</Link> <br/>
          <Link href="https://www.youtube.com/@Ivan_Stereotekk">YouTube</Link> <br/>
          <Link href="https://www.mixcloud.com/ivanstereotekk/">MixCloud</Link> <br/>
          <Link href="https://ssirecords.bandcamp.com/album/deep-silence-ssi-059">BandCamp</Link> <br/>
          <Link href="https://music.apple.com/us/artist/ivan-stereotekk/834646426">Apple Music</Link><br/>
          <Link href="https://share.google/XEdxfdbZdpUYNEDQ1">Google Results</Link> <br/>
          <br/>
          </pre>
          <br/>
          <br/>
          <hr/>
          <br/>
          <br/>
          <br/>






   </div>


</div>






  );
}
