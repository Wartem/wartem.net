const arrow = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`
const out = (name, url, style='') => `<a class="${style}" target="_blank" rel="noopener" href="${url}">${name} ${arrow('out')}</a>`
const link = (name, key, style='') => `<a class="${style}" data-page="${key}" href="#${key}">${name} ${arrow('arrow')}</a>`
const github = 'https://github.com/Wartem'
const mods = 'https://www.gta5-mods.com'
const voicecard = github+'/seeed-voicecard'
const profile = mods+'/users/R3QQ'
const fffr = mods+'/scripts/family-friendly-free-roaming'
const blog = 'https://mwasteson.blogspot.com'
const email = ['tcatnoc','metraw','ten'].map(part=>[...part].reverse().join(''))
const address = email[0]+'@'+email[1]+'.'+email[2]
const mail = `<a href="mailto:${address}" rel="nofollow">${address} ${arrow('out')}</a>`
const contact = `<section class="reach"><h3>Contact</h3><div>${mail}${out('GitHub',github)}</div></section>`
const footer = `${contact}<p class="credit">© ${new Date().getFullYear()} Wartem · Built for the curious.</p>`
const gallery = (...items) => `<div class="gallery">${items.map(([src,alt])=>
  `<a target="_blank" rel="noopener" href="/images/${src}"><img loading="lazy" src="/images/${src}" alt="${alt}"></a>`
).join('')}</div>`
const directory = rows => `<ul class="directory">${rows.map(([name,url,note])=>
  `<li>${out(name,url)}${note ? `<span>${note}</span>` : ''}</li>`
).join('')}</ul>`

export const achievement = `<a class="achievement" href="#mods" data-page="mods"><strong>200k+</strong> GTA V mod downloads ${arrow('arrow')}</a>`
const studio = link('More projects','lab','more-link')
const projects = [
  ['Erik on the Road','Browser game','Drive a blue station wagon through a Swedish summer landscape and beyond. The road behind this portfolio comes from the game.','Play the game','/onroad/',
    `<h3>How the background works</h3><p>The car follows the bends in the road using the game’s own map and driving physics. Close this panel and press C to switch between the chase camera, a wide view and the driver’s seat. Press P to pause or F to hide the page.</p>`],
  ['WartemWeather','Weather dashboard','Compare forecasts from several weather models in one place. Follow the changes in local conditions hour by hour.','Open dashboard','/apps/weather/',
    gallery(['weather_app.png','WartemWeather forecast graphs'])],
  ['Family-Friendly Free-Roaming','GTA V mod','I made Family-Friendly Free-Roaming (FFFR) for the PC version of GTA V. It lets you explore the map with fewer interruptions and turns off violence by default. You can spend the afternoon driving a taxi, cycling in the mountains or taking a submarine out to sea.','View mod',fffr,
    `${out('Read my FFFR guide','https://sites.google.com/view/r3qq/family-friendly-free-roaming/fffr-3-0','more-link')}
    ${gallery(['GTAV%20Family%20Friendly%20Free%20Roaming%20-%20on%20the%20road.jpg','A drive in Family-Friendly Free-Roaming'])}
    <h3>Going along for the ride</h3>
    <p>Press B near a passing car and your character will run over and climb in as a passenger. Press B again to change seats, or N to take the wheel. If you’re driving, you can honk to offer people a lift. Come to a complete stop and honk again to let them out.</p>
    <p>There’s also a shortcut for getting unstuck. If you’re stranded on a trail, it can take you back to a paved road. If you’re in a large plane, it takes you to the desert airfield.</p>
    <h3>Over 200 settings</h3>
    <p>The default configuration keeps police and disruptive events out of free roam. I also included alternatives. You can try a police chase where the officers can’t hurt you, or fill the sky with flying cars and fireworks. Enable the in-game menu to switch between configurations as you play.</p>
    <h3>Building the mod</h3>
    <p>I worked on FFFR in my spare time over six or seven years. It grew to more than 20,000 lines of C++. I used the Script Hook V SDK, and much of the work involved figuring out what GTA V’s native functions did. I compared calls in decompiled scripts, then tested different parameter values in the game.</p>
    ${link('All GTA V mods and research','mods','more-link')}`],
  ['OpenArt','Python','OpenArt prepares museum data for art viewers and dashboards. I also built a 2D viewer in Unity for Windows.','OpenArt on GitHub',github+'/OpenArt',
    `${gallery(['NGArt%20Viewer%202022.jpg','OpenArtViewer with a collection of paintings'])}
    <h3>OpenArtViewer</h3><p>The viewer stores artwork records and image links in SQLite. Filter by type, title, year or artist, then select a thumbnail to see details and download a larger image. I chose SQLite with a possible Android port in mind.</p>
    ${directory([['OpenArtViewer 1.0 for Windows','/files/OpenArtViewer%201.0.zip','ZIP · 40.5 MB'],['National Gallery of Art','https://www.nga.gov/open-access-images.html','Open images and collection data']])}`],
  ['WebGL Playground','Unity','I built this 3D ball game for Windows. The browser port is experimental and only partly functional.','Try Unity WebGL','/pages/unitywebgl.html',
    `${gallery(['rollaball2.jpg','Unity ball game'],['bilspeldemo.jpg','Early car game demo'])}
    <h3>Camera and controls</h3><p>Use WASD to move and Space to shoot. Move the mouse to orbit the ball and scroll to change the distance. Getting that third-person camera to follow smoothly was one of the hardest parts of the project.</p>`],
  ['ProjectHub','Python','A modular launcher that brings my Python experiments and demos together in one place.','View on GitHub',github+'/WartemProjectHub',
    gallery(['code_from_project_hub.png','Python source from ProjectHub'])+studio],
  ['seeed-voicecard','Raspberry Pi · Linux audio','I got ReSpeaker microphones working again on newer Raspberry Pi kernels. Seeed Studio had stopped supporting the audio drivers years earlier, so I forked HinTak’s version and built on his work.','View on GitHub',voicecard,
    `<h3>Getting the clock right</h3>
    <p>Compiling the driver was only part of the job. The ReSpeaker 2-Mic Pi HAT also needed the right clock signal. I updated the board’s device tree overlay to configure its master clock and adapted the driver to changes in the Linux audio system, including those in kernel 6.12.</p>
    <h3>From installation to a test recording</h3>
    <p>I put together an installer for the Raspberry Pi 4 and 5. It selects the board configuration and uses DKMS to build the driver for the installed kernel. I also added terminal tools for testing a Pi over SSH.</p>
    <p>The checks go beyond finding the sound card. They record short samples at different rates and formats, then check for problems such as clipping and uneven channel levels. The project documents tests on a Raspberry Pi 5 with Linux 6.6 and 6.12.</p>`]
]
const list = projects.map(([title],i)=>
  `<a href="#work-${i}" data-page="work-${i}"><small>0${i+1}</small><span>${title}</span>${arrow('arrow')}</a>`
).join('')
const highlight = [
  ['Vehicle Remote Central Locking','vehicle-remote-central-locking','577313-Vehicle%20Remote%20Central%20Locking.png','Lock and unlock vehicles from inside or outside the car.'],
  ['Respawn Alternatives','spawn-where-you-died','a673ed-Respawn%20Alternatives%20Logo.jpg','Choose where to respawn, get back into play faster or teleport. Also called Custom Player-Spawning.'],
  ['Family-Friendly Free-Roaming','family-friendly-free-roaming','68a11a-FFFR_menu.jpg','Explore the city with fewer interruptions and without violent encounters.']
].map(([title,slug,file,copy])=>`<a class="feature" target="_blank" rel="noopener" href="${mods}/scripts/${slug}">
  <img loading="lazy" referrerpolicy="no-referrer" src="https://img.gta5-mods.com/q95/images/${slug}/${file}" alt="">
  <div><strong>${title} ${arrow('out')}</strong><span>${copy}</span></div></a>`).join('')
const profiles = `<div class="profiles">
  <a target="_blank" rel="noopener" href="${profile}"><img src="/images/5Mods.jpg" alt="">R3QQ on GTA5-Mods ${arrow('out')}</a>
  <a target="_blank" rel="noopener" href="https://sites.google.com/view/r3qq"><img src="/images/R3QQ2015ProfileImage.jpg" alt="">Original project site ${arrow('out')}</a></div>`

export const pages = {
  projects: `<h2 id="panel-title">Projects</h2>${achievement}<div class="work-list">${list}</div>${studio}${footer}`,
  about: `<h2 id="panel-title">About me</h2>
    <p>I’m Wartem. I like building tools to solve problems I run into. My projects range from GTA V mods and a museum collection viewer to the driving game running behind this page.</p>
    ${contact}
    <h3>GTA V mods</h3>${achievement}<p>I published my C++ mods under the name ${out('R3QQ',profile)}. Family-Friendly Free-Roaming alone grew to more than 20,000 lines of code. I’ve also helped parents get the mods running.</p>
    ${link('Browse all ten mods and my research','mods','more-link')}
    <h3>Python and Java</h3><p>I use Flask for web apps, Pandas and Matplotlib for data analysis and graphs. I also work with web scraping, the OpenAI API and Java client–server applications.</p>
    ${studio}
    <h3>Games and art</h3><p>I’ve built a ball game and a museum collection viewer in Unity. My driving game runs in the background here.</p>
    <div class="work-list">${link('Erik on the Road','work-0')}${link('Unity WebGL','work-4')}${link('OpenArtViewer for Windows','work-3')}${link('Read the blog','blog')}</div>
    <p class="credit">Curious builds &amp; thoughtful code · © ${new Date().getFullYear()} Wartem</p>`,
  mods: `<h2 id="panel-title">GTA V mods</h2>
    <a class="total" href="${profile}" target="_blank" rel="noopener"><strong>200k+</strong><span>downloads across all my mods<br>on GTA5-Mods under R3QQ ${arrow('out')}</span></a>
    <h3>Mod highlights</h3><div class="highlights">${highlight}</div>
    ${link('Behind Family-Friendly Free-Roaming','work-2','more-link')}
    <h3>More modifications</h3>${directory([
      ['Team Up',mods+'/scripts/team-up'],
      ['Neutralized Adult Textures',mods+'/misc/neutralized-adult-textures','Texture edits using OpenIV, YDR and YTD editors and Photoshop.'],
      ['Tunable Home Radio',mods+'/scripts/tunable-home-radio'],
      ['Cautious Drivers',mods+'/scripts/cautious-drivers'],
      ['Auto Skip Radio Stations',mods+'/scripts/auto-skip-radio-stations'],
      ['Muted Speech and Pain',mods+'/scripts/muted-speech-and-pain'],
      ["Player Can’t Be Dragged Out",mods+'/scripts/playercannotbedraggedout']
    ])}
    <h3>Researching native functions</h3>
    <p>To figure out what a native function did, I started with the game’s own scripts. I gathered every occurrence I could find in decompiled GTA V scripts, removed duplicates and grouped the remaining calls so I could compare them side by side.</p>
    <p>I looked at what was happening in the game around each call and which arguments changed between examples. That gave me a working theory about the function and its parameters. I then tried different input values in the game to see which effects matched my predictions and where I needed to revise them.</p>
    <p>Once I knew what a function did, I could put it to work in a mod. I tested how often a script needed to run to change an action without wasting time each frame.</p>
    <p>I contributed findings to Alexander Blade’s native function database and learned from other contributors. Some of that work went on to be used in projects including FiveM.</p>
    ${directory([['Native function database','https://www.dev-c.com/nativedb'],['R3QQ on Pastebin','https://pastebin.com/u/R3QQ','150k+ views across my posts, including research notes.']])}
    ${profiles}${footer}`,
  lab: `<h2 id="panel-title">More projects</h2>
    <h3>Raspberry Pi and Linux</h3>${link('seeed-voicecard','work-6','more-link')}
    <h3>Python</h3>${directory([
      ['OpenArt',github+'/OpenArt','Prepare open art data for other applications.'],
      ['ABC_Trainer',github+'/ABC_Trainer','Learn the alphabet with PyGame and PySide6.'],
      ['ProjectHub',github+'/WartemProjectHub','Manage several Python projects from a single launcher.'],
      ['Python snippets',github+'/python-snippets','Small solutions including encryption and decryption.'],
      ['LeetCode','https://leetcode.com/Wartem/','125+ problems solved, with published solutions.'],
      ['CheckiO','https://py.checkio.org/user/Wartem/solutions/share/6d5d63e048c243cdee9f9d608bf1ea74/','115+ problems solved, with published solutions.']
    ])}
    <h3>Java</h3>${directory([
      ['Client and server',github+'/client-server-feature-examples','Sockets, streams, threads and messages in JSON.'],
      ['Java snippets',github+'/java-code-snippets/tree/master/src/main/java','A collection of problem-solving exercises.'],
      ['Basic bank account',github+'/basic-account-example/tree/main/src/se/wartem/example','An exercise in writing readable code.']
    ])}
    <h3>Web experiments</h3><p>Small projects in HTML, CSS and JavaScript. Speech playback depends on the device.</p>${directory([
      ['Rosentorget','/rosentorget/index.html','A single-page demo with CSS image transitions, Grid and Flexbox.'],
      ['Months and seasons','/pages/the-months.html','A calendar of pictograms with spoken labels.'],
      ['Memory','/pages/memory.html','A simple matching game for kids.'],
      ['Find the odd image','/pages/remove_odd.html'],
      ['Image viewer','/pages/imageviewer.html','Filter images by file name or path.'],
      ['Canvas drawings','/apps/canvas-effects/diff-eff.html','Work in progress, best on a larger screen.'],
      ['Days of the week','/apps/the-week/the-week.html','An experiment with shapes and speech synthesis.']
    ])}${link('Selected projects','projects','more-link')}${footer}`,
  blog: `<h2 id="panel-title">Blog</h2><p>I publish my posts on Blogger.</p>
    ${out('Open blog',blog,'primary')}
    <iframe title="Wartem on Blogger" class="posts" src="${blog}" referrerpolicy="no-referrer"></iframe>${footer}`,
  menu: `<h2 id="panel-title">Menu</h2><div class="work-list">${link('Projects','projects')}${link('GTA V mods','mods')}${link('More projects','lab')}${link('About','about')}${link('Blog','blog')}</div>${footer}`
}
projects.forEach(([title,type,copy,label,url,extra],i)=>{
  pages['work-'+i] = `<a class="back" data-page="projects" href="#projects">${arrow('arrow')} All projects</a>
    <div class="kind">0${i+1} &nbsp; / &nbsp; ${type}</div>
    <h2 id="panel-title">${title}</h2><p>${copy}</p>${out(label,url,'primary')}${extra}${contact}`
})
export function fillHome(){
  document.querySelector('#index-list').innerHTML = list
  document.querySelector('.magazine .contact').innerHTML = link('More projects','lab')+out('GitHub',github)+link('Contact','about')
  document.querySelector('.intro').insertAdjacentHTML('afterbegin',achievement)
  document.querySelector('header').insertAdjacentHTML('beforeend',achievement)
}
