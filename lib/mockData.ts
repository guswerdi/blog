export interface Post {
    title: string;
    slug: { current: string };
    excerpt: string;
    mainImage?: any; // Using simple objects or strings for mock images
    categories: string[];
    publishedAt: string;
    author: {
        name: string;
        image?: any;
        bio?: string;
    };
    body: string | any[]; // Simplified for mock
}

export const mockPosts: Post[] = [
    {
        title: "The Hidden Waterfalls of Northern Bali",
        slug: { current: "hidden-waterfalls-northern-bali" },
        excerpt: "Discover the pristine cascades tucked away in the jungle, far from the tourist crowds.",
        mainImage: {
            asset: {
                url: "https://images.unsplash.com/photo-1546484475-7f7bd55792da?q=80&w=2574&auto=format&fit=crop"
            },
            alt: "Sekumpul Waterfall"
        },
        categories: ["Nature", "Adventure"],
        publishedAt: "2023-11-15T12:00:00Z",
        author: {
            name: "Putu Ayu",
            bio: "Local guide and nature enthusiast."
        },
        body: `
      <p>The humidity hits you the moment you step out of the car, a thick, sweet embrace of jungle air. Here in the northern highlands of Bali, the world feels older, slower. The roar of motorbikes from the south is replaced by the deafening chorus of cicadas and the distant thrum of falling water.</p>
      <br>
      <p>We had been driving for three hours, winding our way up through the spine of the island, past the misty calderas of Bedugul and down into the dense green valleys of Buleleng. Our destination was not on any of the glossy brochures available in the hotel lobby. It was a whisper, a rumor of a waterfall that the locals kept for themselves.</p>
      <br>
      <h2>The Descent into the Green</h2>
      <br>
      <p>The path down was less a trail and more a suggestion of gravity. Steps carved into the mud, slick with moss and morning rain. "Hati-hati," my guide, Wayan, cautioned—<em>careful</em>. The canopy above was so dense that the midday sun was filtered into a submarine twilight, painting everything in shades of fern and emerald.</p>
      <br>
      <p>As we descended, the sound grew louder. A physical vibration in the chest. And then, through a break in the vines, we saw it. Not just water falling, but a cathedral of mist and stone.</p>
      <br>
      <blockquote>
        "Bali is a mood, an aspiration, a tropical state of mind. But here, in the cold spray of the falls, it is a raw, elemental force."
      </blockquote>
      <br>
      <h2>Sekumpul: The Seven Pointed Star</h2>
      <br>
      <p>Often referred to as the most beautiful waterfall in Bali, Sekumpul is actually a collection of seven separate cascades. From the viewing platform, they look like white veins pumping life into the dark rock face. But to truly understand them, you have to go to the bottom.</p>
      <br>
      <img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2574&auto=format&fit=crop" alt="Sekumpul Waterfall cascading through lush jungle" />
      <br>
      <p>The trek is punishing for the unprepared. Your knees will tremble, and your breath will catch in the humidity. But the reward is absolute solitude in a place that feels like the beginning of the world.</p>
      <br>
      <h3>What to bring for the trek:</h3>
      <br>
      <ul>
        <li><strong>Sturdy hiking sandals:</strong> Flip-flops will be eaten by the mud.</li>
        <li><strong>Waterproof bag:</strong> The spray is intense, even hundreds of meters away.</li>
        <li><strong>Change of clothes:</strong> You will get wet. Embrace it.</li>
        <li><strong>Cash:</strong> For the local guides who maintain these perilous paths.</li>
      </ul>
      <br>
      <p>At the base of the falls, the wind whipped the water into a frenzy. I waded into the pool, the water surprisingly cold, shocking the heat from my skin. Looking up, the sky was a distant slit of blue, framed by towering cliffs draped in vines. In that moment, the traffic of Seminyak and the beach clubs of Canggu felt like a different planet entirely.</p>
      <br>
      <p>This is the Bali that seduced the first travelers. Wild, untamed, and breathtakingly indifferent to your presence. It demands effort, yes. But it gives back something far more valuable than a tan: awe.</p>
    `
    },
    {
        title: "A Culinary Journey Through Ubud",
        slug: { current: "culinary-journey-ubud" },
        excerpt: "From warungs to fine dining, explore the diverse flavors that make Ubud the cultural heart of Bali.",
        mainImage: {
            asset: {
                url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2574&auto=format&fit=crop"
            },
            alt: "Balinese Organic Food"
        },
        categories: ["Food", "Culture"],
        publishedAt: "2023-10-28T09:00:00Z",
        author: {
            name: "Chef Made",
            bio: "Culinary expert specializing in traditional Balinese cuisine."
        },
        body: `
      <p>Ubud is not just about yoga and rice terraces; it is a paradise for foodies. The town offers a unique blend of traditional Balinese dishes and modern health‑conscious cuisine.</p>
      <br>
      <h2>Babi Guling at Ibu Oka</h2>
      <br>
      <p>No trip to Ubud is complete without trying Babi Guling (suckling pig). Ibu Oka is legendary for a reason – the meat is crispy on the outside, juicy inside, served with fragrant rice and sambal.</p>
      <br>
      <h2>Locavore</h2>
      <br>
      <p>For a fine‑dining experience, Locavore offers tasting menus that exclusively use local Indonesian ingredients. Their innovative dishes have put Ubud on the global culinary map.</p>
      <br>
      <h2>Local Markets & Street Food</h2>
      <br>
      <p>Visit the Ubud Market for fresh tropical fruits, spices, and traditional snacks. Don’t miss the famous <em>jaje</em> (Balinese cakes) and <em>satay lilit</em> (fish satay) sold by street vendors.</p>
      <br>
      <h2>Vegan & Health‑Focused Cafés</h2>
      <br>
      <p>Ubud’s café scene caters to all diets. Try the plant‑based bowls at <strong>Clear Café</strong> or the smoothie bowls at <strong>Alchemy</strong>, both offering nutrient‑rich, Instagram‑worthy meals.</p>
      <br>
      <h2>Cooking Workshops</h2>
      <br>
      <p>Many locals offer cooking classes where you can learn to make traditional dishes like <em>bebek betutu</em> (slow‑cooked duck) and <em>lawar</em> (spiced vegetable salad).</p>
      <br>
      <p>Whether you’re a gourmet connoisseur or a casual traveler, Ubud’s culinary landscape promises unforgettable flavors.</p>
    `
    },
    {
        title: "Sunset Chasing in Uluwatu",
        slug: { current: "sunset-chasing-uluwatu" },
        excerpt: "Where to find the best cliffside views and golden hours in the southern peninsula.",
        mainImage: {
            asset: {
                url: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=2670&auto=format&fit=crop"
            },
            alt: "Uluwatu Cliff Sunset"
        },
        categories: ["Travel", "Beaches"],
        publishedAt: "2023-12-05T17:30:00Z",
        author: {
            name: "Sarah Jenkins",
            bio: "Travel blogger based in Bali."
        },
        body: `
      <p>Uluwatu offers dramatic cliffside views that are unmatched anywhere else on the island. As the sun dips below the horizon, the sky turns into a canvas of oranges and purples.</p>
      <br>
      <h2>Sunset Spots</h2>
      <br>
      <p>The most iconic spot is the Uluwatu Temple cliff, where you can watch the sun melt into the Indian Ocean while traditional Kecak fire dances echo in the distance.</p>
      <br>
      <h2>Single Fin</h2>
      <br>
      <p>A classic spot to watch the surfers below while enjoying a cold drink. The laid‑back vibe and live music make it a favorite hangout for both locals and travelers.</p>
      <br>
      <h2>Karang Boma Cliff</h2>
      <br>
      <p>For a more secluded experience, hike out to Karang Boma. The sheer drop into the ocean is breathtaking (and terrifying!). The viewpoint offers a panoramic 360° vista of the coastline.</p>
      <br>
      <h2>Practical Tips</h2>
      <br>
      <ul>
        <li>Visit early in the evening to secure a good spot before crowds arrive.</li>
        <li>Bring a light jacket – it can get breezy as the sun sets.</li>
        <li>Respect the local culture; dress modestly when near the temple area.</li>
      </ul>
      <br>
      <p>Whether you’re chasing the perfect golden hour shot or simply soaking in the serene atmosphere, Uluwatu’s sunsets are unforgettable.</p>
    `
    },
    {
        title: "Traditional Crafts of Tenganan Village",
        slug: { current: "traditional-crafts-tenganan" },
        excerpt: "Exploring the ancient art of double ikat weaving in one of Bali's oldest villages.",
        mainImage: {
            asset: {
                url: "https://images.unsplash.com/photo-1526485856375-9110812fbf35?q=80&w=2670&auto=format&fit=crop"
            },
            alt: "Balinese Weaving"
        },
        categories: ["Culture", "Art"],
        publishedAt: "2023-09-12T10:15:00Z",
        author: {
            name: "Wayan Sudiarta",
            bio: "Cultural historian."
        },
        body: `
      <p>Tenganan Pegringsingan is one of the distinct Bali Aga villages, which maintain pre-Majapahit Balinese culture. They are famous for 'Geringsing', a double ikat woven cloth.</p>
      <h2>The Process</h2>
      <p>The creation of a single Geringsing cloth can take years. The threads are dyed before weaving to create the intricate patterns.</p>
    `
    },

    {
        title: "Digital Nomad Life: A Realistic View",
        slug: { current: "digital-nomad-life-bali" },
        excerpt: "Beyond the Instagram photos—what it's really like to live and work remotely in paradise.",
        mainImage: {
            asset: {
                url: "https://images.unsplash.com/photo-1520333789090-1afc82db536a?q=80&w=2671&auto=format&fit=crop"
            },
            alt: "Coworking Space Bali"
        },
        categories: ["Lifestyle", "Work"],
        publishedAt: "2023-12-10T14:45:00Z",
        author: {
            name: "Alex Rivera",
            bio: "Software Engineer and Nomad."
        },
        body: `
      <p>Living in Bali is a dream for many, but it comes with its challenges. From visa runs to slow internet days, here is the unvarnished truth.</p>
      <h2>Community</h2>
      <p>The biggest perk is the community. You are surrounded by creative and ambitious people from all over the world.</p>
    `
    },
    {
        title: "Luxury Stays: The Best Villas in Seminyak",
        slug: { current: "best-villas-seminyak" },
        excerpt: "Indulge in private pools, butler service, and high-end design.",
        mainImage: {
            asset: {
                url: "https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?q=80&w=2574&auto=format&fit=crop"
            },
            alt: "Luxury Villa"
        },
        categories: ["Accommodation", "Luxury"],
        publishedAt: "2023-11-20T11:00:00Z",
        author: {
            name: "Elena Riche",
            bio: "Luxury travel consultant."
        },
        body: `
      <p>Seminyak is the upscale shopping and dining capital of Bali. It is also home to some of the most luxurious private villas.</p>
      <h2>W Hotel</h2>
      <p>While a hotel, the W offers private pool villas that are simply stunning.</p>
      <h2>The Legian</h2>
      <p>Classic luxury right on the beach. Impeccable service and style.</p>
    `
    },
    {
        title: "Mount Batur Sunrise Trek",
        slug: { current: "mount-batur-sunrise-trek" },
        excerpt: "Hiking an active volcano in the dark to witness one of the most magical sunrises on earth.",
        mainImage: {
            asset: {
                url: "https://images.unsplash.com/photo-1605648825624-9df21dca9a29?q=80&w=2564&auto=format&fit=crop"
            },
            alt: "Mount Batur Sunrise"
        },
        categories: ["Adventure", "Hiking"],
        publishedAt: "2023-10-05T03:00:00Z",
        author: {
            name: "Ketut Trekker",
            bio: "Mountain guide."
        },
        body: `
      <p>The alarm goes off at 1:30 AM. It's cold and dark. But as you reach the summit of Mount Batur and see the sky turn pink over Lake Batur and Mount Agung, you realize it was all worth it.</p>
      <h2>What to Bring</h2>
      <p>A good jacket, headlamp, and sturdy shoes are essential. It gets surprisingly cold at the top!</p>
    `
    },
    {
        title: "Surfing for Beginners in Canggu",
        slug: { current: "surfing-beginners-canggu" },
        excerpt: "Learn the basics of surfing at Batu Bolong and Echo Beach with tips for first-timers.",
        mainImage: {
            asset: {
                url: "https://images.unsplash.com/photo-1537519646099-335112f03225?q=80&w=2670&auto=format&fit=crop"
            },
            alt: "Canggu Surfing"
        },
        categories: ["Sports", "Surfing"],
        publishedAt: "2023-11-01T08:00:00Z",
        author: {
            name: "Jake Waves",
            bio: "Surf instructor."
        },
        body: `
          <p>Canggu isn't just for digital nomads sipping flat whites in co-working spaces—it's a surfer's playground. If you've never surfed before, Batu Bolong beach offers long, gentle waves perfect for learning. The vibe is relaxed, the instructors are patient, and the sunsets are spectacular.</p>
          <br>
          <p>I remember my first lesson vividly. I spent more time underwater than on the board, swallowing what felt like half the Indian Ocean. But when I finally stood up—even for just three seconds—it was pure magic. That feeling of gliding across the water, even briefly, is addictive.</p>
          <br>
          <h2>Best Beaches for Beginners</h2>
          <br>
          <p><strong>Batu Bolong</strong> is the go-to spot for first-timers. The waves are soft and rolling, breaking gently over a sandy bottom. You'll see dozens of learners here every morning, wobbling on foam boards and grinning ear to ear.</p>
          <br>
          <p><strong>Echo Beach</strong>, just a short walk north, offers slightly bigger swells. Once you've got the basics down at Batu Bolong, Echo is where you progress. The waves have more power, and the crowd thins out a bit.</p>
          <br>
          <p><strong>Old Man's</strong> is another mellow option, popular with longboarders and those who prefer a more laid-back session. The wave is forgiving, and the beach bar makes for a perfect post-surf hangout.</p>
          <br>
          <h2>Essential Gear</h2>
          <br>
          <p>You don't need to invest in expensive equipment right away. Most surf schools provide everything you need for your lesson. But if you're planning to surf regularly, here's what to consider:</p>
          <br>
          <ul>
            <li><strong>Soft-top board (7-9 ft)</strong> – Longer boards are more stable and easier to paddle. Don't go too short too soon.</li>
            <li><strong>Rash guard or wetsuit</strong> – Bali's water is warm, but a rash guard protects from sunburn and board rash.</li>
            <li><strong>Leash</strong> – Keeps your board attached to your ankle. Non-negotiable for safety.</li>
            <li><strong>Wax</strong> – Provides grip on the board. Tropical wax is best for warm water.</li>
            <li><strong>Reef booties</strong> – Optional, but useful if you venture to reef breaks.</li>
          </ul>
          <br>
          <h2>Finding the Right Instructor</h2>
          <br>
          <p>There are countless surf schools in Canggu, but not all are created equal. Look for instructors who:</p>
          <br>
          <ul>
            <li>Have small class sizes (ideally 3-4 students per instructor)</li>
            <li>Speak your language fluently</li>
            <li>Emphasize ocean safety and awareness</li>
            <li>Offer video analysis to help you improve faster</li>
          </ul>
          <br>
          <p>A good instructor will teach you how to read the ocean, not just how to stand on a board. Understanding wave sets, rip currents, and lineup etiquette is crucial.</p>
          <br>
          <h2>Tips for First-Timers</h2>
          <br>
          <p>Here's what I wish someone had told me before my first session:</p>
          <br>
          <ul>
            <li><strong>Practice your pop-up on the beach first.</strong> Muscle memory matters. Do it 20 times on sand before you hit the water.</li>
            <li><strong>Stay relaxed.</strong> Tension makes everything harder. Breathe, smile, and don't take yourself too seriously.</li>
            <li><strong>Keep your eyes on the horizon.</strong> Where you look is where you go. Don't stare at your feet.</li>
            <li><strong>Paddle hard.</strong> Most beginners don't paddle enough. You need speed to catch the wave.</li>
            <li><strong>Respect the locals.</strong> Don't drop in on someone else's wave. Wait your turn in the lineup.</li>
            <li><strong>Start early.</strong> Morning sessions (6-8 AM) have the best conditions and fewer crowds.</li>
          </ul>
          <br>
          <h2>What to Expect in Your First Week</h2>
          <br>
          <p><strong>Day 1-2:</strong> You'll spend most of your time in the whitewater (broken waves near shore). Your arms will be sore from paddling. You might stand up once or twice. That's normal.</p>
          <br>
          <p><strong>Day 3-4:</strong> Your pop-up gets smoother. You start to feel the rhythm of the ocean. You catch more waves and ride them a bit longer.</p>
          <br>
          <p><strong>Day 5-7:</strong> You're hooked. You start thinking about wave conditions before you even get out of bed. You might attempt to paddle out to the lineup (the area beyond the breaking waves). You'll probably get worked by a set, but you'll come up laughing.</p>
          <br>
          <h2>Common Beginner Mistakes</h2>
          <br>
          <p><strong>Popping up too early or too late.</strong> Timing is everything. Wait until you feel the wave push you forward, then commit.</p>
          <br>
          <p><strong>Standing too far back on the board.</strong> Your weight should be centered. Too far back and the nose lifts, killing your speed.</p>
          <br>
          <p><strong>Giving up after one bad session.</strong> Everyone has off days. The ocean is humbling. Come back tomorrow.</p>
          <br>
          <blockquote>
            "Surfing is the most blissful experience you can have on this planet, a taste of heaven." — John McCarthy
          </blockquote>
          <br>
          <h2>Beyond the Basics</h2>
          <br>
          <p>Once you're comfortable catching whitewater waves and riding them to shore, you'll naturally want to progress. This means paddling out to the lineup, learning to duck-dive or turtle-roll, and catching unbroken green waves.</p>
          <br>
          <p>That's when surfing transforms from a fun beach activity into a lifelong obsession. You'll start checking surf forecasts, planning trips around swell patterns, and boring your non-surfer friends with wave talk.</p>
          <br>
          <p>But for now, just focus on that first wave. The one that makes you forget everything else. The one that makes you understand why people rearrange their entire lives around this strange, beautiful pursuit.</p>
          <br>
          <p>See you in the water.</p>
        `
    },
];

export function getAllPosts(): Post[] {
    return mockPosts;
}

export function getPostBySlug(slug: string): Post | undefined {
    return mockPosts.find((post) => post.slug.current === slug);
}
