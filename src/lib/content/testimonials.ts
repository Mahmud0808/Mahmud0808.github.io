import { Review } from '@/lib/types';

export const leadReview: Review = {
  client: 'marijnko',
  source: 'Fiverr',
  country: 'Croatia',
  quote:
    'I had an outstanding experience working with this freelancer! He delivered a complete Android Studio project with full, detailed documentation — and did so well ahead of the agreed deadline. His technical expertise and deep understanding of both Android development and the overall project requirements were impressive from the start. The code he delivered is clean, well-structured, and highly professional. He followed best practices and made sure everything was scalable and easy to maintain. Every function and module was clearly documented, which made the entire project incredibly easy to understand and continue working on. Communication was smooth and consistent throughout. He was proactive, quick to respond, and always open to feedback or changes. He not only met all expectations but exceeded them in every possible way — from delivery time and code quality to clarity of documentation and overall professionalism. I highly recommend him to anyone looking for a reliable, skilled, and dedicated Android developer. I will definitely be working with him again in the future!',
};

export const reviews: Review[] = [
  {
    client: 'rajupatra546',
    source: 'Fiverr',
    country: 'India',
    quote:
      'Excellent experience working with him! He transformed my app idea into a sleek, engaging social platform with great features. Very responsive, cooperative, and delivered on time. Will definitely work together again!',
  },
  {
    client: 'rakanaaaaaaaaaa',
    source: 'Fiverr',
    country: 'Saudi Arabia',
    quote:
      'Told me he needed 3 days and finished in less than a day with amazing work.',
  },
  {
    client: 'rajupatra546',
    source: 'Fiverr',
    country: 'India',
    quote:
      'Outstanding experience! He delivered high-quality work and built an incredibly user-friendly admin panel and app. Very professional, responsive, and completed the project on time. Highly recommended for any app development project! I will definitely hire him again for future updates.',
  },
  {
    client: 'Joshua T',
    source: 'Fiverr',
    country: 'Nigeria',
    quote:
      'Incredible work! Delivered a complex Java backend project flawlessly and faster than expected. He is super-efficient, highly skilled, and a true lifesaver!',
  },
  {
    client: 'sofix19',
    source: 'Fiverr',
    country: 'Croatia',
    quote: 'Very professional and fast. All recommendations for this guy!',
  },
  {
    client: 'Michaelmalka Tx',
    source: 'Fiverr',
    country: 'United States',
    quote: 'just the best we will keep hiring him',
  },
  {
    client: 'marijnko',
    source: 'Fiverr',
    country: 'Croatia',
    quote: 'the best person on the platform',
  },
  {
    client: 'rakanaaaaaaaaaa',
    source: 'Fiverr',
    country: 'Saudi Arabia',
    quote: 'Amazing quick add ons in a matter of hours',
  },
  {
    client: 'Michaelmalka Tx',
    source: 'Fiverr',
    country: 'United States',
    quote: 'one of the best developers',
  },
  {
    client: 'Joshua T',
    source: 'Fiverr',
    country: 'Nigeria',
    quote:
      'Really happy with the work! Everything was done smoothly and just as I asked. Super easy to work with and quick to respond. Would definitely work together again.',
  },
  {
    client: 'Kyler',
    source: 'Telegram',
    country: 'United States',
    quote:
      'Love your app and everything you do! I wish that women protector app you have was also for iPhone because I would absolutely have my gf install that on her phone... Amazing work and it will one day save a life',
  },
];

export const featuredReviewCount = 4;

export const reviewCounts = [leadReview, ...reviews].reduce<
  Record<string, number>
>((counts, review) => {
  counts[review.client] = (counts[review.client] ?? 0) + 1;
  return counts;
}, {});
