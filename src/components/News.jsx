import Container from "./ui/Container";
import revTtDanielPortrait from "../assets/news/rev-tt-daniel-duluth-naacp.jpg";

export default function News() {
  return (
    <section id="news" aria-labelledby="news-heading" className="bg-[#f8f5ee] py-14 md:py-20">
      <Container>
        <h2 id="news-heading" className="text-3xl font-extrabold tracking-tight md:text-5xl">
          TT Daniel in the News
        </h2>
        <article className="mt-7 grid overflow-hidden rounded-2xl border border-[#ded2bd] bg-white sm:grid-cols-[minmax(0,1fr)_12.5rem] sm:items-center md:grid-cols-[minmax(0,1fr)_15rem]">
          <img
            src={revTtDanielPortrait}
            alt="Rev. TT Daniel smiling in a dark suit"
            width={600}
            height={750}
            loading="lazy"
            className="w-full sm:col-start-2 sm:row-start-1"
          />
          <div className="p-5 sm:col-start-1 sm:row-start-1 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#725626]">
              Duluth NAACP
            </p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight md:text-2xl">
              Rev. TT Daniel to preach at the MLK Community Worship Service
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700 md:text-base">
              <time dateTime="2027-01-17T16:00:00-06:00">Sunday, January 17, 2027 at 4 p.m. CST</time>
              <br />
              Pilgrim Congregational Church (UCC), Duluth, Minnesota
            </p>
            <a
              href="https://duluthnaacp.org/mlk/"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#725626] underline decoration-[#b39a70] underline-offset-4 transition hover:text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#725626]"
            >
              View the Duluth NAACP announcement <span className="ml-2" aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </Container>
    </section>
  );
}
