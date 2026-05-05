import Link from 'next/link';
import SectionSplit from '@/components/home/SectionSplit';

export default function AboutPreview() {
  return (
    <SectionSplit
      title="About Us"
      imageNode={
        <img
          src="https://akm-img-a-in.tosshub.com/indiatoday/images/story/202108/us_school_reuters_1200x768.png"
          alt="Students studying at Gokul School"
          className="w-full h-full object-cover rounded-l-3xl"
        />
      }
    >
      <p className="text-gray-300 leading-relaxed text-base">
        Gokul School is an English medium, co-educational day school that provides a premier educational experience for children from Early Years through High School. Our diverse student body comes together to learn, grow, and inspire one another in a state-of-the-art campus.
      </p>
      <Link
        href="/about"
        className="inline-block w-max border border-[#C5A059] text-[#C5A059] px-6 py-2 rounded-lg hover:bg-[#C5A059] hover:text-white transition uppercase tracking-wider font-bold"
      >
        Read More About Us
      </Link>
    </SectionSplit>
  );
}
