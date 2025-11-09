'use client'

import { useState } from 'react'
import styles from './page.module.css'

const authorsData = {
  japanese: [
    {
      name: "Ryūnosuke Akutagawa",
      lived: "1892-1927",
      insight: "Died at 35 by suicide. His work 'Rashōmon' explores the decay of human morality when survival is at stake. The story suggests truth is subjective—shaped by self-preservation. Akutagawa's depression and imposter syndrome drove him to perfectionism, yet he never felt his work was enough. The lesson: external validation won't cure internal emptiness. You build worth through action, not acclaim.",
      wisdom: "Master the art of seeing multiple perspectives. Reality isn't singular—it's fractured by each person's survival needs and biases. Don't seek 'the truth'; seek understanding of why people construct their truths."
    },
    {
      name: "Osamu Dazai",
      lived: "1909-1948",
      insight: "Attempted suicide five times before succeeding at 38. 'No Longer Human' isn't just fiction—it's his confession. Dazai felt fundamentally unable to connect with others, wearing masks constantly. The hidden detail: his charm and humor were survival mechanisms, not authentic self-expression. He shows that charisma can coexist with profound alienation. The trap is thinking external success or relationships will fix internal disconnection.",
      wisdom: "Authenticity is uncomfortable. Most people prefer charming masks to raw honesty. But masks exhaust you. Learn to be selectively vulnerable—find people who can handle your truth, not those who need your performance."
    },
    {
      name: "Doppo Kunikida",
      lived: "1871-1908",
      insight: "Romanticist poet who died in poverty at 37. His idealism clashed with Japan's rapid modernization. Kunikida believed in beauty, nature, and human connection in an increasingly mechanized world. The hidden truth: idealism without pragmatism leads to suffering. He couldn't adapt, and it destroyed him. Yet his poetry endures because principles matter—even when they hurt you.",
      wisdom: "Have ideals, but don't be rigid. The world doesn't owe you consistency with your values. Adapt your methods while keeping your core intact. Survival requires flexibility; integrity requires knowing what's non-negotiable."
    },
    {
      name: "Jun'ichirō Tanizaki",
      lived: "1886-1965",
      insight: "Obsessed with beauty, aesthetics, and the sensual. 'In Praise of Shadows' argues that Western culture destroys mystery with harsh light—true beauty exists in ambiguity and shadow. Tanizaki understood that not everything should be seen clearly. Some truths, some feelings, are more powerful when left partially hidden. He lived to 79 because he accepted paradox and complexity rather than demanding clarity.",
      wisdom: "Embrace ambiguity. The need for total clarity and control creates anxiety. Let some things remain mysterious. Not everything requires understanding or resolution."
    },
    {
      name: "Kenji Miyazawa",
      lived: "1896-1933",
      insight: "Died at 37 of tuberculosis, lived in poverty, gave away his rice to starving farmers. His children's stories carry Buddhist philosophy about suffering and compassion. The hidden layer: Miyazawa's selflessness was also self-neglect. He died because he gave everything away, including his health. The lesson isn't just altruism—it's that martyrdom doesn't serve anyone if you're dead.",
      wisdom: "Compassion starts with self-preservation. You can't pour from an empty cup. Help others, but not at the cost of your survival. There's no honor in self-destruction disguised as kindness."
    },
    {
      name: "Kyōka Izumi",
      lived: "1873-1939",
      insight: "Master of supernatural horror reflecting psychological terror. His ghost stories aren't about literal ghosts—they're about guilt, repression, and the parts of ourselves we disown. Izumi understood that the scariest things aren't external; they're the aspects of ourselves we refuse to acknowledge. His work survived because he didn't shy away from darkness.",
      wisdom: "Face your shadow self. The traits you deny—anger, selfishness, darkness—don't disappear. They grow stronger in the dark. Integrate them consciously or they'll control you unconsciously."
    },
    {
      name: "Natsume Sōseki",
      lived: "1867-1916",
      insight: "Studied in England, returned to Japan feeling alienated from both cultures. His novel 'Kokoro' explores loneliness, guilt, and the impossibility of true connection. Sōseki had severe neuroses and depression, yet he's Japan's most celebrated modern novelist. The insight: you don't have to be 'fixed' to create meaningful work. Your damage can be your material.",
      wisdom: "Stop waiting to be healed before you start building. Your flaws, your pain—they're not obstacles to overcome before you can live. They're part of your depth. Use them."
    },
    {
      name: "Atsushi Nakajima",
      lived: "1909-1942",
      insight: "Died at 33 of asthma during WWII. His story 'The Moon Over the Mountain' is about a failed poet transformed into a tiger, losing his humanity but gaining power. The allegory: ambition and bitterness can make you monstrous. Nakajima died young, but his work warns against letting failure consume you into something unrecognizable.",
      wisdom: "Failure changes you—but you choose how. You can become bitter and monstrous, or you can let it make you wiser. The pain is the same; the interpretation determines who you become."
    },
    {
      name: "Ogai Mori",
      lived: "1862-1922",
      insight: "Military doctor and novelist who served in the Russo-Japanese War. Watched men die, made decisions that cost lives. His work balances duty, morality, and pragmatism. Mori understood that leadership means making choices where all options have casualties. The hidden truth: sometimes there is no 'right' answer, only the least wrong one. Maturity is acting anyway.",
      wisdom: "Moral paralysis is a luxury. In real stakes situations, you won't have perfect information or clean choices. Decide with what you have, act, and own the consequences. Indecision is also a choice—usually the worst one."
    }
  ],
  russian: [
    {
      name: "Fyodor Dostoevsky",
      lived: "1821-1881",
      insight: "Faced execution by firing squad—pardoned at the last second. That near-death moment shaped everything he wrote. 'Notes from Underground' shows that humans will choose suffering over being controlled, even when it's irrational. Dostoevsky understood that we're not logical creatures seeking happiness—we're creatures seeking meaning, even in pain. His gambling addiction and epilepsy weren't separate from his genius; they were part of his understanding of human contradictions.",
      wisdom: "You're not rational. Stop pretending you make decisions based on logic. You make them based on emotion, then rationalize. Understand your real motivations—not the story you tell yourself. Most people lie to themselves more than others."
    },
    {
      name: "Nikolai Gogol",
      lived: "1809-1852",
      insight: "Burned the manuscript of his masterpiece 'Dead Souls' Part II before dying. Deeply religious, guilt-ridden, possibly gay in a culture that gave him no space for it. His work uses absurdity and humor to expose society's rot. The hidden truth: laughter is a weapon against despair. Gogol went mad because he took everything too seriously, including his own salvation. He destroyed his work because it didn't meet his impossible standards.",
      wisdom: "Perfectionism is self-destruction. 'Good enough' is often better than 'perfect but never done.' Don't burn your work—literal or metaphorical—because it doesn't match the impossible image in your head. Ship it. Iterate. Improve. But don't destroy."
    },
    {
      name: "Ivan Turgenev",
      lived: "1818-1883",
      insight: "Exiled for his criticism of serfdom. 'Fathers and Sons' captures the generational conflict between idealism and cynicism, tradition and progress. Turgenev lived between worlds—too liberal for conservatives, too moderate for revolutionaries. The lesson: nuance doesn't win popularity contests. Extreme positions get attention; measured positions get ignored. But measured positions are usually correct.",
      wisdom: "Resist tribal thinking. The truth is usually in the messy middle, not in the clean extremes. You'll be attacked from both sides for not picking a team. That's the price of intellectual honesty."
    },
    {
      name: "Alexander Pushkin",
      lived: "1799-1837",
      insight: "Killed in a duel at 37 defending his wife's honor. Russia's greatest poet died over gossip and ego. Pushkin was passionate, romantic, and ultimately killed by pride. The brutal lesson: honor culture is a trap. He died for nothing—his wife's alleged affair didn't matter; his legacy did. Letting ego dictate your actions is a young man's mistake.",
      wisdom: "Pride will kill you. Most conflicts aren't about the stated issue—they're about ego. Learn to distinguish between what actually matters and what just feels important. Walk away from the duel."
    }
  ],
  american: [
    {
      name: "Edgar Allan Poe",
      lived: "1809-1849",
      insight: "Died in delirium at 40, found wandering in someone else's clothes. Alcoholic, possibly drug-addicted, definitely traumatized by watching everyone he loved die young. Poe invented detective fiction and psychological horror because he lived in both. His work shows that terror isn't external—it's the mind eating itself. 'The Tell-Tale Heart' isn't about a murder; it's about guilt becoming unbearable. Poe understood that we torture ourselves far more effectively than any external enemy could.",
      wisdom: "Your mind is the battlefield. External circumstances matter less than your internal narrative. Most suffering is self-generated through rumination, guilt, and catastrophic thinking. Control the story you tell yourself."
    },
    {
      name: "Mark Twain",
      lived: "1835-1910",
      insight: "Lost his fortune in bad investments, lost his wife and two daughters, became increasingly cynical in old age. 'The Adventures of Huckleberry Finn' is a masterpiece about moral development—choosing conscience over culture. But Twain's life shows that wisdom doesn't guarantee happiness. He grew bitter despite his insight. The hidden truth: understanding human nature doesn't protect you from pain.",
      wisdom: "Knowledge isn't armor. You can be wise and still suffer. You can see through society's BS and still be hurt by it. Don't expect awareness to save you—expect it to give you tools, not immunity."
    },
    {
      name: "John Steinbeck",
      lived: "1902-1968",
      insight: "'East of Eden' explores timshel—'thou mayest.' Not 'thou shalt' or 'thou shalt not,' but 'thou mayest choose.' Steinbeck believed in moral agency even in brutal circumstances. He witnessed the Depression, the Dust Bowl, and massive suffering. His work says: you're not determined by your conditions, but you are shaped by them. The subtle point: freedom exists, but it's harder for some than others. Acknowledge both.",
      wisdom: "You have agency, but context matters. 'Pull yourself up by your bootstraps' ignores that some people don't have boots. But victim mentality ignores that you can still act within constraints. Navigate between determinism and individualism."
    },
    {
      name: "H.P. Lovecraft",
      lived: "1890-1937",
      insight: "Died in poverty at 46, racist, xenophobic, terrified of basically everything. His cosmic horror emerged from his fear that humans are insignificant in an indifferent universe. Lovecraft's bigotry came from the same place as his horror—fear of the unknown, the different, the uncontrollable. The irony: his philosophy of cosmic insignificance should have made racism seem absurd. If we're all meaningless, why care about race? He couldn't integrate his own insights.",
      wisdom: "Philosophical insight doesn't automatically translate to personal growth. You can understand something intellectually and still fail emotionally. Theory and practice are different domains. Integration requires work."
    },
    {
      name: "Francis Scott Fitzgerald",
      lived: "1896-1940",
      insight: "Alcoholic who died at 44 thinking he was a failure. 'The Great Gatsby' is about the American Dream's hollowness—the idea that reinvention and wealth will fulfill you. Fitzgerald lived this delusion and it destroyed him. He and his wife Zelda spiraled into addiction and mental illness chasing glamour. The hidden truth: he knew it was empty while doing it. Awareness doesn't equal prevention.",
      wisdom: "You can know something is destroying you and still not stop. Addiction—to substances, validation, status—operates below conscious control. Knowing better doesn't mean doing better. You need systems, not just insights."
    },
    {
      name: "Nathaniel Hawthorne",
      lived: "1804-1864",
      insight: "'The Scarlet Letter' is about public shame and private guilt. Hawthorne descended from Puritan judges who presided over the Salem Witch Trials—he added the 'w' to his name to distance himself. His work explores inherited guilt and moral complexity. The insight: you carry your ancestors' sins whether you want to or not. But you can refuse to perpetuate them.",
      wisdom: "You inherit patterns—family trauma, cultural biases, historical guilt. Awareness is the first step; deliberate action is the second. You're not responsible for your inheritance, but you are responsible for what you do with it."
    },
    {
      name: "Jack London",
      lived: "1876-1916",
      insight: "Died at 40, possibly by suicide, definitely by lifestyle. Adventurer, socialist, alcoholic. 'The Call of the Wild' romanticizes nature's brutality—survival of the fittest. London lived hard and burned out fast. The contradiction: he advocated for social justice while believing in social Darwinism. He never resolved this tension. The lesson: unintegrated contradictions will tear you apart.",
      wisdom: "Examine your contradictory beliefs. Most people hold incompatible ideas without noticing. This creates internal friction and bad decisions. Force yourself to reconcile or choose. Intellectual consistency reduces psychological stress."
    },
    {
      name: "Ernest Hemingway",
      lived: "1899-1961",
      insight: "Survived plane crashes, wars, and numerous injuries. Committed suicide with a shotgun at 61. His 'iceberg theory'—show only the surface, imply the depth—reflected his emotional style. Hemingway couldn't talk about feelings, so he wrote around them. 'The Old Man and the Sea' is about dignity in defeat. The brutal irony: he couldn't apply his own philosophy. Strength became rigidity; stoicism became isolation.",
      wisdom: "Stoicism without emotional processing is suppression. It will kill you. 'Man up' culture creates suicide statistics. Real strength includes vulnerability. Learn to articulate pain before it becomes unbearable."
    }
  ],
  european: [
    {
      name: "Arthur Rimbaud",
      lived: "1854-1891",
      insight: "Wrote all his revolutionary poetry before age 21, then quit literature entirely. Became a trader in Africa, died at 37 from cancer. Rimbaud rejected his genius, abandoned the art world's praise, and chose obscurity. The hidden truth: mastery doesn't guarantee fulfillment. He found poetry meaningless despite changing literature forever. Sometimes the thing you're best at isn't the thing that makes you whole.",
      wisdom: "Talent isn't destiny. Being good at something doesn't mean you should do it forever. People will tell you to maximize your gifts. Ignore them if it makes you miserable. Your life is yours, not your résumé's."
    },
    {
      name: "Paul Verlaine",
      lived: "1844-1896",
      insight: "Had a tumultuous, violent affair with Rimbaud. Shot him during an argument. Alcoholic, imprisoned, religiously conflicted about his sexuality. His poetry captures beauty in decay and love in destruction. Verlaine's life shows that passion and toxicity often intertwine. The lesson: intense connection isn't the same as healthy connection. The most memorable relationships are often the worst for you.",
      wisdom: "Drama isn't depth. Intense doesn't mean meaningful. Toxic relationships feel profound because they're volatile, but they're just volatile. Calm, stable love feels boring until you're mature enough to recognize its value."
    },
    {
      name: "William Shakespeare",
      lived: "1564-1616",
      insight: "Explored every human emotion and condition. His tragedies show that fatal flaws are often strengths taken too far—Macbeth's ambition, Hamlet's thoughtfulness, Othello's passion. Shakespeare understood that virtue and vice aren't opposites; they're gradients. The same trait that makes you great can destroy you if unbalanced.",
      wisdom: "Your strengths are your weaknesses. Confidence becomes arrogance. Caution becomes paralysis. Passion becomes recklessness. Self-awareness is knowing when your strength is tipping into dysfunction."
    },
    {
      name: "Oscar Wilde",
      lived: "1854-1900",
      insight: "Imprisoned for homosexuality, died in exile at 46 in poverty. 'The Picture of Dorian Gray' is about hidden corruption behind a beautiful surface. Wilde's brilliance and wit couldn't protect him from a society that criminalized his existence. The insight: charm is a shield, not armor. Wit can deflect but not defend. He joked until he couldn't anymore.",
      wisdom: "Humor as defense has limits. It's a coping mechanism, not a solution. Eventually, you have to face what you're joking about. Don't mistake deflection for resolution."
    },
    {
      name: "Franz Kafka",
      lived: "1883-1924",
      insight: "Worked an insurance job he hated, never saw his novels published, requested they be burned after his death (his friend didn't comply). 'The Metamorphosis' is about waking up as something monstrous—but everyone treats it as an inconvenience, not a tragedy. Kafka understood bureaucratic absurdity and existential alienation. The hidden truth: he wasn't writing surrealism; he was writing realism about how systems treat individuals.",
      wisdom: "Institutions don't care about you. You're a number, a cog, a liability. Don't expect organizations to recognize your humanity. Build meaning outside of systems that treat you as disposable."
    },
    {
      name: "Agatha Christie",
      lived: "1890-1976",
      insight: "Disappeared for 11 days in 1926 after her husband asked for divorce—found at a hotel under an assumed name, possibly dissociative fugue. She wrote 66 detective novels about solving mysteries, but her own life contained unsolved moments. Christie understood that people are puzzles, and sometimes even they don't have all the pieces. The insight: you can be logical about others and irrational about yourself.",
      wisdom: "Objectivity about yourself is nearly impossible. You're too close, too invested. Seek external perspectives you trust. Your self-narrative is always biased."
    },
    {
      name: "André Gide",
      lived: "1869-1951",
      insight: "Nobel Prize winner who wrote about authenticity and moral freedom while trapped in a sexless marriage (to his cousin). His homosexuality was an open secret. 'The Immoralist' argues that societal morality often contradicts personal authenticity. Gide lived in tension between truth and propriety. The lesson: public persona and private self often diverge. Integration is painful but necessary.",
      wisdom: "Living a double life corrodes you. The gap between who you are and who you pretend to be creates constant stress. Alignment might cost you socially, but fragmentation costs you psychologically. Choose your integrity carefully."
    },
    {
      name: "Jules Verne",
      lived: "1828-1905",
      insight: "Wrote visionary science fiction predicting submarines, space travel, and deep-sea exploration. But he was also controlling and conventional in personal life. Verne imagined radical futures but lived conservatively. The contradiction: you can envision transformation without embodying it. Ideas are easier than change.",
      wisdom: "Imagination doesn't equal action. It's easy to theorize, envision, and plan. Execution is different. Don't confuse thinking about change with making change. One is comfortable; the other requires risk."
    }
  ],
  other: [
    {
      name: "Giovanni Verga",
      lived: "1840-1922",
      insight: "Sicilian writer of verismo (realism), depicting the harsh lives of peasants and fishermen. 'The House by the Medlar Tree' shows families destroyed by poverty and ambition. Verga understood that social mobility is often a trap—the pursuit destroys more than it delivers. The hidden truth: sometimes staying where you are preserves more than climbing higher.",
      wisdom: "Ambition has costs. Upward mobility requires sacrifice—roots, relationships, identity. Sometimes it's worth it; often it's not. Assess honestly what you're trading."
    },
    {
      name: "Rabindranath Tagore",
      lived: "1861-1941",
      insight: "Nobel Prize in Literature. Polymath—poet, composer, playwright, painter. Lost his wife, two daughters, and father in quick succession. His work balances profound loss with spiritual resilience. Tagore's insight: suffering can deepen you without defining you. He transformed grief into art without being consumed by it.",
      wisdom: "Pain is inevitable; bitterness is optional. Tragedy either breaks you or expands you. The difference is whether you let it close you off or open you up. Choose expansion consciously—it won't happen automatically."
    },
    {
      name: "Sadeq Hedayat",
      lived: "1903-1951",
      insight: "Iranian writer, died by suicide in Paris at 48. 'The Blind Owl' is a surreal exploration of despair, alienation, and madness. Hedayat couldn't reconcile traditional Iranian culture with modernist thought. The tension destroyed him. The lesson: being caught between worlds with no solid ground is unbearable. You need a foundation, even if you question it.",
      wisdom: "Cultural dislocation is real trauma. Belonging to multiple worlds or none creates identity fragmentation. Build something—community, philosophy, practice—to anchor yourself. Floating indefinitely breaks people."
    },
    {
      name: "Yukio Mishima",
      lived: "1925-1970",
      insight: "Committed ritual suicide at 45 after a failed coup attempt to restore imperial Japan. Bodybuilder, novelist, nationalist. Mishima romanticized death, beauty, and honor. His work explores the conflict between tradition and modernity, body and intellect. The brutal truth: he lived his aesthetic philosophy to its logical conclusion—death as the ultimate aesthetic act. Ideology taken to extremes becomes self-destruction.",
      wisdom: "Beware ideologies that glorify death or suffering. If your philosophy's logical endpoint is your destruction, it's a bad philosophy. Beauty, honor, tradition—valuable, but not worth dying for performatively. Live for your values; don't martyr yourself to them."
    },
    {
      name: "Howard Phillips Lovecraft",
      lived: "1890-1937",
      insight: "Cosmic horror reflecting existential dread and xenophobia. Lovecraft feared everything—other races, seafood, air conditioning. His monsters represented fear of the unknown and uncontrollable. Despite his bigotry, his work resonates because existential insignificance is universal. The insight: fear drives both creativity and hatred. Channel it into creation, not destruction.",
      wisdom: "Fear is energy. It can fuel paranoia and hatred, or it can fuel art and exploration. Same emotion, different direction. Recognize when fear is making you creative versus when it's making you destructive."
    },
    {
      name: "Herman Melville",
      lived: "1819-1891",
      insight: "'Moby-Dick' flopped during his lifetime. Worked as a customs inspector for 19 years, forgotten by the literary world. Rediscovered after his death. Melville's obsession—Captain Ahab's monomaniacal hunt—reflects destructive obsession. The lesson: the thing you chase can destroy you. Also, timing matters. Great work doesn't always get recognized when it's made.",
      wisdom: "Obsession is dangerous. Single-minded pursuit of one goal blinds you to everything else—relationships, health, other opportunities. Also, legacy isn't immediate. Don't measure your worth by contemporary recognition."
    },
    {
      name: "Louisa May Alcott",
      lived: "1832-1888",
      insight: "Wrote 'Little Women' for money, not passion. It became her legacy despite her preferring gothic thrillers. Alcott supported her family financially through writing. The hidden truth: commercial success and artistic fulfillment are often separate. She resented the work that made her famous. The lesson: you can be successful and still unfulfilled if it's not aligned with your values.",
      wisdom: "External success doesn't guarantee internal satisfaction. Praise, money, recognition—they're nice, but they're not purpose. If you're chasing metrics instead of meaning, you'll win and still feel empty."
    }
  ]
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('japanese')
  const [selectedAuthor, setSelectedAuthor] = useState(null)

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <h1>文豪<br/>STRAY<br/>DOGS</h1>
          <div className={styles.subtitle}>Literary Shadows</div>
        </div>

        <nav className={styles.nav}>
          <button
            className={activeCategory === 'japanese' ? styles.active : ''}
            onClick={() => { setActiveCategory('japanese'); setSelectedAuthor(null); }}
          >
            Japanese
          </button>
          <button
            className={activeCategory === 'russian' ? styles.active : ''}
            onClick={() => { setActiveCategory('russian'); setSelectedAuthor(null); }}
          >
            Russian
          </button>
          <button
            className={activeCategory === 'american' ? styles.active : ''}
            onClick={() => { setActiveCategory('american'); setSelectedAuthor(null); }}
          >
            American
          </button>
          <button
            className={activeCategory === 'european' ? styles.active : ''}
            onClick={() => { setActiveCategory('european'); setSelectedAuthor(null); }}
          >
            European
          </button>
          <button
            className={activeCategory === 'other' ? styles.active : ''}
            onClick={() => { setActiveCategory('other'); setSelectedAuthor(null); }}
          >
            Other
          </button>
        </nav>

        <div className={styles.quote}>
          "We are all walking archives of our literary ghosts."
        </div>
      </aside>

      <main className={styles.main}>
        <header className={styles.header}>
          <h2>{activeCategory.toUpperCase()} AUTHORS</h2>
          <div className={styles.line}></div>
        </header>

        <div className={styles.content}>
          {!selectedAuthor ? (
            <div className={styles.authorGrid}>
              {authorsData[activeCategory].map((author, idx) => (
                <article key={idx} className={styles.authorCard} onClick={() => setSelectedAuthor(author)}>
                  <h3>{author.name}</h3>
                  <p className={styles.lived}>{author.lived}</p>
                  <div className={styles.readMore}>→ Read their story</div>
                </article>
              ))}
            </div>
          ) : (
            <article className={styles.authorDetail}>
              <button className={styles.back} onClick={() => setSelectedAuthor(null)}>← Back</button>
              <h2>{selectedAuthor.name}</h2>
              <p className={styles.lived}>{selectedAuthor.lived}</p>

              <section className={styles.section}>
                <h3>The Reality Behind The Legend</h3>
                <p>{selectedAuthor.insight}</p>
              </section>

              <section className={styles.section}>
                <h3>What This Means For You</h3>
                <p>{selectedAuthor.wisdom}</p>
              </section>

              <div className={styles.divider}>* * *</div>
            </article>
          )}
        </div>

        <footer className={styles.footer}>
          <p>These authors died. Their characters live. Their lessons remain.</p>
          <p className={styles.footerNote}>Emotional intelligence isn't comfort—it's clarity.</p>
        </footer>
      </main>
    </div>
  )
}
