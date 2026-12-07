'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { DesignerCard, SlideArrows } from '../components/ui';
import MotionWrapper from '../components/ui/motion-wrapper';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// Custom Swiper pagination styles
const swiperStyles = `
  .swiper-pagination-bullet-custom {
    width: 8px !important;
    height: 8px !important;
    background: rgba(255, 255, 255, 0.5) !important;
    opacity: 1 !important;
    border-radius: 50% !important;
    margin: 0 4px !important;
  }

  .swiper-pagination-bullet-custom-active {
    background: #26d07c !important;
  }
`;

// Add styles to head
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = swiperStyles;
  document.head.appendChild(style);
}

// Designer interface
interface Designer {
  id: string | number;
  name: string;
  position: string;
  image: string;
  social: {
    wonbar?: string;
    instagram?: string;
  };
  urls: {
    instagram: string;
    booking: string;
    youtube?: string;
  };
  description: string;
}

// Fallback designer data (used when API is not available)
const fallbackDesignersData: { sinsa: Designer[]; konkuk: Designer[]; wangsimni: Designer[]; apgujeong: Designer[] } = {
  sinsa: [
    {
      id: 1,
      name: '태원빠',
      position: '대표 원장',
      image: '/sinsa/태원빠.webp',
      social: {
        wonbar: '@WonBar',
        instagram: '@atlanc_wonbar'
      },
      urls: {
        instagram: 'https://instagram.com/atlanc_wonbar',
        booking: 'https://naver.me/GfCpS0ha',
        youtube: 'https://www.youtube.com/channel/UCgil4B6Ag7wC9j0nXLPEhpQ'
      },
      description: '항상 저희 아뜰랑 맨즈헤어를 빛나게 해주셔서 감사합니다!!',
    },
    {
      id: 2,
      name: '다애',
      position: '실장',
      image: '/sinsa/다애.webp',
      social: {
        wonbar: '',
        instagram: '@atlanc_daae'
      },
      urls: {
        instagram: 'https://instagram.com/atlanc_daae',
        booking: 'https://naver.me/GB0zpbjR'
      },
      description: '| 컨설팅 마스터 | 일상 속 완벽한 변화는 헤어스타일로부터 시작됩니다. 두상과 얼굴형에 가장 최적인 당신만의 이미지를 디자인합니다.',
    },
    {
      id: 3,
      name: '서한',
      position: '디자이너',
      image: '/sinsa/서한.webp',
      social: {
        wonbar: '',
        instagram: '@atlanc_s'
      },
      urls: {
        instagram: 'https://instagram.com/atlanc_s',
        booking: 'https://naver.me/5UT9DgW2'
      },
      description: '편한 손질로 하루의 시작을 행복하게 만들어드립니다!',
    },
    {
      id: 4,
      name: '수현',
      position: '디자이너',
      image: '/sinsa/수현.webp',
      social: {
        wonbar: '',
        instagram: '@atlanc_soohyun'
      },
      urls: {
        instagram: 'https://instagram.com/atlanc_soohyun',
        booking: 'https://naver.me/xXDTs98A'
      },
      description: '여자들이 좋아하는 꾸안꾸 느낌의 네추럴한 스타일을 추구합니다. 지나치게 화려하거나 인위적이지 않은, 가볍고 손질이 편한 디자인으로 고객님 본연의 아름다움을 살려 드리겠습니다!!',
    },
    {
      id: 5,
      name: '승빈',
      position: '디자이너',
      image: '/sinsa/승빈.webp',
      social: {
        wonbar: '',
        instagram: '@atlanc_bin'
      },
      urls: {
        instagram: 'https://instagram.com/atlanc_bin',
        booking: 'https://naver.me/GG7lQx3C'
      },
      description: '대한민국 남성의 두상·모질·라이프스타일까지 고려한 1:1 맞춤 헤어 컨설턴트, 승빈T',
    },
    {
      id: 6,
      name: '범',
      position: '디자이너',
      image: '/sinsa/범.webp',
      social: {
        wonbar: '',
        instagram: 'atlanc_bum'
      },
      urls: {
        instagram: 'https://www.instagram.com/atlanc_bum',
        booking: 'https://naver.me/FjC2sZ66'
      },
      description: '샤프하고 트렌디한 디자인을 추구합니다. 간편한 손질과 요즘 느낌의 멋스러운 포인트로, 본인이 가진 개성과 분위기를 살린 멋을 만들어 드립니다!!',
    }
  ],
  konkuk: [
    {
      id: 1,
      name: '태원빠',
      position: '대표 원장',
      image: '/konkuk/태원빠.webp',
      social: {
        wonbar: '@WonBar',
        instagram: '@atlanc_wonbar'
      },
      urls: {
        instagram: 'https://instagram.com/atlanc_wonbar',
        booking: 'https://naver.me/G9pb9FlM',
        youtube: 'https://www.youtube.com/channel/UCgil4B6Ag7wC9j0nXLPEhpQ'
      },
      description: '항상 저희 아뜰랑 맨즈헤어를 빛나게 해주셔서 감사합니다!!'
    },
    {
      id: 2,
      name: '민종',
      position: '원장',
      image: '/konkuk/민종.webp',
      social: {
        wonbar: '',
        instagram: 'atlanc_minjong'
      },
      urls: {
        instagram: 'https://instagram.com/atlanc_minjong',
        booking: 'https://naver.me/FgTHJqD1'
      },
      description: '대화와 디테일로 당신만의 분위기를 디자인해, 더 나은 하루를 만들어드립니다.'
    },
    {
      id: 3,
      name: '영재',
      position: '팀장',
      image: '/konkuk/영재.webp',
      social: {
        wonbar: '',
        instagram: 'atlanc_genius.0'
      },
      urls: {
        instagram: 'https://instagram.com/atlanc_genius.0',
        booking: 'https://naver.me/Gq9JsxDL'
      },
      description: '헤어스타일 하나로 당신의 인생이 달라지게 만들어 드리겠습니다!'
    },
    {
      id: 4,
      name: '새로',
      position: '디자이너',
      image: '/konkuk/새로.webp',
      social: {
        wonbar: '',
        instagram: 'atlanc_saero'
      },
      urls: {
        instagram: 'https://instagram.com/atlanc_saero',
        booking: 'https://naver.me/FkL7Wemh'
      },
      description: '[당신만을 위한 1:1 맞춤 컨설팅] 실패 없는 맞춤 컨설팅으로 디테일한 디자인을 선물해드립니다.'
    },
    {
      id: 5,
      name: '승원',
      position: '디자이너',
      image: '/konkuk/승원.webp',
      social: {
        wonbar: '',
        instagram: 'atlanc_sw'
      },
      urls: {
        instagram: 'https://instagram.com/atlanc_sw',
        booking: 'https://naver.me/FdosOn3T'
      },
      description: '스타일은 바뀌어도, 인생머리는 진심에서 시작됩니다.'
    }
  ],
  wangsimni: [
    {
      id: 1,
      name: '찬희',
      position: '수석 디자이너',
      image: '/wangsimni/찬희.webp',
      social: {
        wonbar: '',
        instagram: '@atlanc_ch'
      },
      urls: {
        instagram: 'https://www.instagram.com/atlanc_ch',
        booking: ''
      },
      description: '청담에서의 경험 바탕으로\n아뜰랑맨즈헤어에서 새로운 시작을 합니다.\n남성 헤어는 작은 차이로 분위기가 달라진다고 생각합니다.\n두상과 얼굴형에 맞춘 정교한 커트,\n손질까지 편한 스타일을 제안해드립니다.\n과하지 않지만 확실하게 달라지는 변화,\n직접 경험해보세요.\n한 분 한 분 충분한 상담 후 디자인해드립니다 :)'
    },
    {
      id: 2,
      name: '민욱',
      position: '디자이너',
      image: '/wangsimni/민욱.webp',
      social: {
        wonbar: '',
        instagram: '@atlanc_minuk'
      },
      urls: {
        instagram: 'https://www.instagram.com/atlanc_minuk',
        booking: ''
      },
      description: '같은 스타일을 해도 왜 어떤 사람은 잘 어울리고,\n어떤 사람은 어색해 보일까요?\n답은 두상과 얼굴형에 있습니다.\n유행 스타일을 흉내 내는 것만으로는\n절대 나에게 어울리는 머리가 될 수 없습니다.\n개개인마다 다른 두상을 분석해\n가장 자연스럽고 균형 잡힌 형태로 교정하고 디자인합니다.\n트렌드는 빠르게 변하지만\n어울리는 형태의 기본은 변하지 않습니다.\n한 번의 시술이 아닌,\n이미지가 달라지는 경험을 원하신다면 편하게 예약 주세요.'
    },
    {
      id: 3,
      name: '지민',
      position: '디자이너',
      image: '/wangsimni/지민.webp',
      social: {
        wonbar: '',
        instagram: '@atlanc_jimin'
      },
      urls: {
        instagram: 'https://www.instagram.com/atlanc_jimin',
        booking: ''
      },
      description: '[맨즈헤어 전문 시스루 댄디 ㅣ 텍스쳐컷 ㅣ 세미리프 ㅣ 리프컷 전문]\n디자이너 지민입니다.\n자연스러운 흐름과 세련된 디테일을 바탕으로,\n고객님의 얼굴형과 분위기에 가장 잘 어울리는 스타일을 찾아드립니다.\n트렌드와 개성을 조화롭게 담아내어 특별한 변화를 선사합니다.\n섬세한 손길로 완성되는 차별화된 컷,\n당신만의 매력을 가장 자연스럽게 표현해드리겠습니다.'
    },
    {
      id: 4,
      name: '승진',
      position: '디자이너',
      image: '/wangsimni/승진.webp',
      social: {
        wonbar: '',
        instagram: '@atlanc_sjin'
      },
      urls: {
        instagram: 'https://www.instagram.com/atlanc_sjin',
        booking: ''
      },
      description: '[쉐도우펌&아이롱펌/1:1맞춤 컨설팅]\n당신의 일상에 가장 가벼운 \'트렌드\'를 입혀드립니다\n안녕하세요, 아뜰랑 맨즈헤어 승진입니다.\n저는 답답하고 뭉치는 스타일보다, 가볍고 흐르는 듯한 텍스처 디자인을 추구합니다.\n상담이 디테일할수록 결과는 완벽해집니다.\n충분한 소통을 통해 \'어울리는 스타일\'과 \'원하는 니즈\'의 접점을 찾아, 컨설팅 해드리겠습니다!'
    }
  ],
  apgujeong: [],
};


export default function DesignersPage() {
  const [activeTab, setActiveTab] = useState<'sinsa' | 'konkuk' | 'wangsimni' | 'apgujeong'>('sinsa');
  const [swiperInstance, setSwiperInstance] = useState<{
    slidePrev: () => void;
    slideNext: () => void;
  } | null>(null);
  const [designersData, setDesignersData] = useState<{ sinsa: Designer[]; konkuk: Designer[]; wangsimni: Designer[]; apgujeong: Designer[] }>(fallbackDesignersData);
  const [loading, setLoading] = useState(true);

  // DB 디자이너 데이터에서 슬라이드 자동 생성
  const heroSlides = useMemo(() => {
    const allDesigners = [
      ...designersData.sinsa,
      ...designersData.konkuk,
      ...designersData.wangsimni,
      ...designersData.apgujeong,
    ];
    return allDesigners.map((d, index) => ({
      id: index + 1,
      image: d.image,
      quote: d.description,
      author: `${d.name} ${d.position}`,
    }));
  }, [designersData]);

  useEffect(() => {
    async function fetchDesigners() {
      try {
        const response = await fetch('/api/designers');
        if (response.ok) {
          const data = await response.json();
          if (data.designers && data.designers.length > 0) {
            // Group designers by location
            const sinsa = data.designers.filter((d: Designer & { location: string }) => d.location === 'sinsa');
            const konkuk = data.designers.filter((d: Designer & { location: string }) => d.location === 'konkuk');
            const wangsimni = data.designers.filter((d: Designer & { location: string }) => d.location === 'wangsimni');
            const apgujeong = data.designers.filter((d: Designer & { location: string }) => d.location === 'apgujeong');

            // Only update if we got data
            if (sinsa.length > 0 || konkuk.length > 0 || wangsimni.length > 0 || apgujeong.length > 0) {
              setDesignersData({
                sinsa: sinsa.length > 0 ? sinsa : fallbackDesignersData.sinsa,
                konkuk: konkuk.length > 0 ? konkuk : fallbackDesignersData.konkuk,
                wangsimni: wangsimni.length > 0 ? wangsimni : fallbackDesignersData.wangsimni,
                apgujeong,
              });
            }
          }
        }
      } catch (error) {
        console.error('Failed to fetch designers:', error);
        // Keep using fallback data
      } finally {
        setLoading(false);
      }
    }

    fetchDesigners();
  }, []);

  return (
    <div className="bg-white">
      <h1 className="sr-only">아뜰랑 맨즈헤어 디자이너 소개</h1>
      {/* Hero Section with Slides */}
      <section className="flex flex-col justify-center items-center h-[890px] max-md:h-[656px] bg-[url('/designers-bg.webp')] bg-cover bg-center px-4 tracking-[-1.5]">        
        {/* Section Title */}
        <div className="flex flex-col gap-1 text-center text-white max-w-4xl">
          <MotionWrapper animation="fadeIn" duration={1}>
            <h2 className="en text-xl max-md:text-[14px] font-semibold text-[var(--color-primary-500))] uppercase">Atlanc Consultant</h2>
          </MotionWrapper>
          <MotionWrapper animation="fadeInUp" delay={0.2}>
            <p className="mt-2 text-4xl max-md:text-[26px] font-bold">전문 맨즈 헤어 컨설턴트가 <br />여러분의 이미지를 완성해드립니다.</p>
          </MotionWrapper>
        </div>

        {/* Hero Slider */}
        <MotionWrapper className="relative w-full max-w-[1440px] h-[405px] max-md:h-[309px] mt-12 px-4" animation="fadeInUp" delay={0.4}>
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            centeredSlides={true}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              bulletClass: 'swiper-pagination-bullet-custom',
              bulletActiveClass: 'swiper-pagination-bullet-custom-active',
            }}
            breakpoints={{
              320: {
                slidesPerView: 1.5,
                spaceBetween: 10,
              },
              640: {
                slidesPerView: 3,
                spaceBetween: 15,
              },
              1024: {
                slidesPerView: 5,
                spaceBetween: 20,
              }
            }}
            className="h-full pb-12"
            onSwiper={setSwiperInstance}
            onSlideChange={(swiper) => {
              // 데스크톱에서만 투명도 애니메이션 적용
              if (window.innerWidth >= 1024) {
                swiper.slides.forEach((slideElement, index) => {
                  const slideContent = slideElement.querySelector('.slide-content') as HTMLElement;
                  if (slideContent) {
                    const distance = Math.abs(index - swiper.activeIndex);
                    let opacity = '0.5';
                    
                    if (distance === 0) {
                      opacity = '1';
                    } else if (distance === 1) {
                      opacity = '0.8';
                    }
                    
                    slideContent.style.opacity = opacity;
                  }
                });
              } else {
                // 모바일에서는 모든 슬라이드 opacity를 1로 설정
                swiper.slides.forEach((slideElement) => {
                  const slideContent = slideElement.querySelector('.slide-content') as HTMLElement;
                  if (slideContent) {
                    slideContent.style.opacity = '1';
                  }
                });
              }
            }}
          >
            {heroSlides.map((slide) => (
              <SwiperSlide key={slide.id}>
                {({ isActive }) => (
                  <div className="relative h-[380px] max-md:h-[309px] w-full">
                    <div 
                      className="slide-content w-full h-full bg-cover bg-center rounded-lg overflow-hidden transition-opacity duration-300"
                      style={{ backgroundImage: `url('${slide.image}')` }}
                    />
                    {slide.quote && isActive && (
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-800/90 rounded-lg">
                        <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5 text-center">
                          <p className="text-white text-sm md:text-base leading-relaxed font-semibold mb-2 max-md:line-clamp-3">
                            {slide.quote.split('\n').map((line, lineIndex) => (
                              <span key={lineIndex}>
                                {line}
                                {lineIndex < slide.quote!.split('\n').length - 1 && <br />}
                              </span>
                            ))}
                          </p>
                          <p className="text-green-200 text-xs md:text-sm">{slide.author}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>
          
          {/* Navigation Arrows - 데스크톱에서만 표시 */}
          <div className="hidden lg:block absolute left-0 top-1/2 transform -translate-y-1/2 z-20">
            <SlideArrows 
              type="01"
              direction="left"
              onClick={() => swiperInstance?.slidePrev()}
            />
          </div>
          <div className="hidden lg:block absolute right-0 top-1/2 transform -translate-y-1/2 z-20">
            <SlideArrows 
              type="01"
              direction="right"
              onClick={() => swiperInstance?.slideNext()}
            />
          </div>
        </MotionWrapper>
      </section>

      {/* Tab Section */}
      <section className="py-20 px-4">
        <div className="max-w-[1440px] mx-auto">
          {/* Tab Buttons */}
          <MotionWrapper className="flex justify-center mb-16 max-md:mb-8" animation="fadeInUp">
            <div className="bg-white border border-gray-200 rounded-full p-[5px]">
              <button
                onClick={() => setActiveTab('sinsa')}
                className={`px-5 py-3 rounded-full text-base font-semibold transition-colors ${
                  activeTab === 'sinsa' 
                    ? 'bg-gray-800 text-[var(--color-primary-500)]' 
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                아뜰랑 신사점
              </button>
              <button
                onClick={() => setActiveTab('konkuk')}
                className={`px-5 py-3 rounded-full text-base font-semibold transition-colors ${
                  activeTab === 'konkuk'
                    ? 'bg-gray-800 text-[var(--color-primary-500)]'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                아뜰랑 건대점
              </button>
              <button
                onClick={() => setActiveTab('wangsimni')}
                className={`px-5 py-3 rounded-full text-base font-semibold transition-colors ${
                  activeTab === 'wangsimni'
                    ? 'bg-gray-800 text-[var(--color-primary-500)]'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                아뜰랑 왕십리점
              </button>
              {/* 압구정점은 디자이너가 등록되면 탭이 보인다 */}
              {designersData.apgujeong.length > 0 && (
                <button
                  onClick={() => setActiveTab('apgujeong')}
                  className={`px-5 py-3 rounded-full text-base font-semibold transition-colors ${
                    activeTab === 'apgujeong'
                      ? 'bg-gray-800 text-[var(--color-primary-500)]'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  아뜰랑 압구정점
                </button>
              )}
            </div>
          </MotionWrapper>

          {/* Designer Cards */}
          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse bg-gray-100 h-[400px] rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {designersData[activeTab].map((designer, index) => (
                <MotionWrapper
                  key={designer.id}
                  animation="fadeInUp"
                  delay={index * 0.1}
                >
                  <DesignerCard
                    name={designer.name}
                    position={designer.position}
                    image={designer.image}
                    social={designer.social}
                    urls={designer.urls}
                    description={designer.description}
                    onDetailClick={() => console.log(`Detail for ${designer.name}`)}
                    onBookingClick={() => console.log(`Booking for ${designer.name}`)}
                  />
                </MotionWrapper>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}