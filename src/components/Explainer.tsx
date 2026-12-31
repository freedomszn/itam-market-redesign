import { BlurText } from './reactbits/BlurText';
export function Explainer() {
  return (
    <section id="how-it-works">
      <div className="sec-head"><BlurText text={"How the\nrotation works"} /></div>
      <div className="rot">
        <div>
          <h3>So, why does the market day keep changing?</h3>
          <p>If you've ever tried to remember Itam Market day by simply picking a weekday, you've probably realised it doesn't work that way.</p>
          <p>The market follows an eight-day cycle. That means the next market day comes eight days after the previous one.</p>
          <p>So a Monday market is followed by a Tuesday market, then Wednesday, Thursday and so on. The weekday keeps moving because eight days is longer than a week.</p>
          <p>That's why checking the date before making the trip is always a good idea. We've made that part easier for you.</p>
        </div>
        <div>
          <h3>What happens when market day falls on a Sunday?</h3>
          <p>Itam Market doesn't hold on Sundays. So, when the eight-day rotation lands on a Sunday, the market holds on Monday instead.</p>
          <p>But there's something important to know: this doesn't cancel or restart the original rotation. The original schedule continues independently.</p>
          <p>This means Monday can appear twice in the market sequence. The first Monday accommodates the Sunday adjustment, while the second Monday is when the original rotation arrives at Monday.</p>
          <p>That's why it's important to follow the actual market calendar rather than assume the market happens on the same weekday every week.</p>
          <p>Take February 2027, for example:</p>
          <ul className="seq">
            <li><span className="when">Saturday, 6 February</span><span className="what">— Market day.</span></li>
            <li className="is-muted"><span className="when">Sunday, 14 February</span><span className="what">— The next cycle falls on a Sunday, so there’s no market.</span></li>
            <li><span className="when">Monday, 15 February</span><span className="what">— The market holds instead.</span></li>
            <li><span className="when">Monday, 22 February</span><span className="what">— The next market day.</span></li>
            <li><span className="when">Tuesday, 2 March</span><span className="what">— The eight-day rotation continues as usual.</span></li>
          </ul>
        </div>
      </div>
      <p className="rot-close">That’s really all there is to it. Eight days at a time, with Sundays moved to Monday. And if keeping track gets confusing, just check the next date here.</p>
    </section>
  );
}
