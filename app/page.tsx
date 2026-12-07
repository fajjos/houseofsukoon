import Image from "next/image";
import Entrance from "@/components/entrance/Entrance";
import ScrollScenes from "@/components/animations/ScrollScenes";
import HomeScene from "@/components/sections/HomeScene";
import HomeDiscovery from "@/components/properties/HomeDiscovery";
import WelcomeNote from "@/components/sections/WelcomeNote";
import ContactForm from "@/components/booking/ContactForm";
import BrassKey from "@/components/ui/BrassKey";
import { properties } from "@/data/properties";
import { brand } from "@/lib/config";
export default function Home() {
  return (
    <>
      <Entrance />
      <ScrollScenes />
      <main id="main">
        <HomeScene />
        <section id="welcome" className="threshold-section page-gutter">
          <div className="threshold-caption">
            <span className="chapter">02 / MAKE YOURSELF COMFORTABLE</span>
            <h2>
              Leave the hurry
              <br />
              <em>at the door.</em>
            </h2>
            <p>
              Somewhere to set down your bags.
              <br />
              And everything else you’ve been carrying.
            </p>
            <p>
              We’re making homes for the in-between days.
              <br />A few nights away. A little longer in Lucknow.
              <br />A place that soon feels familiar.
            </p>
            <p className="annotation">A quieter kind of everyday.</p>
          </div>
          <figure className="threshold-photo" data-window>
            <Image
              src="/images/everyday-room.jpg"
              alt="A quiet real interior with worn timber furniture, white curtains and a teapot. Lifestyle inspiration."
              fill
              sizes="(max-width:760px) 75vw, 34vw"
            />
            <figcaption className="annotation">
              Nothing to do.
              <br />
              Nowhere else to be.
            </figcaption>
          </figure>
          <span className="threshold-foot">
            A HOUSE BECOMES A HOME IN THE LITTLE MOMENTS.
          </span>
        </section>
        <HomeDiscovery homes={properties.filter((p) => p.featured)} />
        <section id="experience" className="rituals page-gutter">
          <div className="rituals-intro">
            <span className="chapter">05 / THE LITTLE THINGS</span>
            <h2>
              No itinerary.
              <br />
              <em>Just a little room.</em>
            </h2>
            <p>
              For an unhurried cup.
              <br />
              For the book you brought along.
              <br />
              For doing absolutely nothing.
            </p>
          </div>
          <figure className="ritual-tea" data-reveal="image">
            <div>
              <Image
                src="/images/tea.jpg"
                alt="A cup of tea and biscuits, photographed in natural light. Illustrative lifestyle image."
                fill
                sizes="(max-width:760px) 60vw, 26vw"
              />
            </div>
            <figcaption>
              <span>i.</span> The first cup is always the best.
            </figcaption>
          </figure>
          <figure className="ritual-room" data-window>
            <div>
              <Image
                src="/images/reading-light.jpg"
                alt="A modest living corner with a sofa, an open door, a plant and a reading lamp. Illustrative photograph."
                fill
                sizes="(max-width:760px) 82vw, 42vw"
              />
            </div>
            <figcaption className="annotation">
              Make this corner yours.
            </figcaption>
          </figure>
          <div className="ritual-note">
            <span className="little-star" aria-hidden="true">
              ✳
            </span>
            <p>
              Clean sheets.
              <br />A light left on.
              <br />
              <em>The comfort of coming back.</em>
            </p>
            <span className="fine">
              Lifestyle photographs are illustrative.
            </span>
          </div>
        </section>
        <section id="about" className="story-section page-gutter">
          <span className="chapter">A HOMEGROWN IDEA · LUCKNOW</span>
          <figure className="story-portrait" data-window>
            <Image
              src="/images/room-study.jpg"
              alt="Open wooden doors and warm afternoon light. Illustrative architectural photography."
              fill
              sizes="(max-width:800px) 70vw, 32vw"
            />
            <figcaption className="annotation">
              Room for a slower day.
            </figcaption>
          </figure>
          <div className="story-copy">
            <h2>
              Somewhere between
              <br />a stay <em>and a home.</em>
            </h2>
            <p>
              House of Sukoon was created with a simple belief: wherever life
              takes you, you deserve a place that feels like home.
            </p>
            <p>
              We bring together thoughtfully designed spaces, everyday comforts
              and the warmth of genuine hospitality, so that every stay feels a
              little more personal.
            </p>
            <span className="annotation">With warmth, from Lucknow.</span>
          </div>
          <div className="story-postcard">
            <span>FROM LUCKNOW, WITH LOVE.</span>
            <div className="postcard-line" />
            <p>
              A city that knows
              <br />
              how to welcome you.
            </p>
            <small>Our neighbourhood guides are on their way.</small>
          </div>
        </section>
        <section id="contact" className="contact page-gutter">
          <div className="contact-intro">
            <span className="chapter">06 / YOUR HOME AWAITS</span>
            <BrassKey />
            <h2>
              Shall we leave
              <br />
              <em>a light on?</em>
            </h2>
            <p>
              Tell us what brings you to Lucknow.
              <br />
              We’ll help you find your home here.
            </p>
            {brand.email && (
              <a href={`mailto:${brand.email}`} className="text-link">
                {brand.email} ↗
              </a>
            )}
            <WelcomeNote />
          </div>
          <div className="enquiry-paper">
            <div className="form-heading">
              <span>A LITTLE ABOUT YOUR STAY</span>
              <span>01 / ENQUIRY</span>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
    </>
  );
}
