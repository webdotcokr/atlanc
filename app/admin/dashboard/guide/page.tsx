import Link from 'next/link';

export const metadata = {
  title: '사용 가이드',
};

const fields = [
  {
    name: '지점',
    required: true,
    desc: '신사점 / 건대점 / 왕십리점 / 더 블랙 중 선택합니다. 선택한 지점의 목록에만 표시됩니다.',
  },
  {
    name: '이름',
    required: true,
    desc: '사이트 카드에 표시되는 이름입니다. (예: 태원빠, 다애)',
  },
  {
    name: '직급',
    required: true,
    desc: '이름 아래에 표시됩니다. (예: 대표 원장, 실장, 디자이너)',
  },
  {
    name: '프로필 이미지',
    required: true,
    desc: '카드 사진입니다. 아래 “사진 준비 요령”을 참고해 주세요.',
  },
  {
    name: '유튜브 계정',
    required: false,
    desc: '카드에 글자로 표시되는 계정명입니다. (예: @WonBar) 없으면 비워 두세요.',
  },
  {
    name: '인스타그램 계정',
    required: false,
    desc: '카드에 글자로 표시되는 계정명입니다. (예: @atlanc_wonbar)',
  },
  {
    name: '인스타그램 URL',
    required: false,
    desc: '인스타 아이콘을 눌렀을 때 이동할 주소입니다. (예: https://instagram.com/atlanc_wonbar)',
  },
  {
    name: '예약 URL',
    required: false,
    desc: '예약 버튼을 눌렀을 때 이동할 주소입니다. 네이버 예약 링크를 넣습니다. (예: https://naver.me/GfCpS0ha)',
  },
  {
    name: '유튜브 URL',
    required: false,
    desc: '유튜브 채널 주소입니다. 없으면 비워 두세요.',
  },
  {
    name: '소개',
    required: true,
    desc: '카드에 들어가는 소개 문구입니다. 줄바꿈 없이 2~3문장 정도가 가장 보기 좋습니다.',
  },
  {
    name: '표시 순서',
    required: false,
    desc: '숫자가 낮을수록 앞에 나옵니다. 대표 원장을 0, 실장을 1처럼 넣으면 됩니다.',
  },
  {
    name: '활성화',
    required: false,
    desc: '체크를 풀면 사이트에서 숨겨집니다. 자료는 그대로 남습니다.',
  },
];

const faq = [
  {
    q: '“디자이너 추가” 저장 버튼이 눌리지 않아요.',
    a: '프로필 이미지를 아직 올리지 않은 경우입니다. 사진을 올려 미리보기가 나타나면 버튼이 활성화됩니다.',
  },
  {
    q: '등록했는데 사이트에 안 보여요.',
    a: '① 활성화 상태인지 확인해 주세요. 목록의 상태 배지가 “비활성”이면 눌러서 “활성”으로 바꿉니다. ② 지점 탭을 확인해 주세요. 신사점으로 등록하면 신사점 탭에만 나옵니다.',
  },
  {
    q: '사진이 잘려서 나와요.',
    a: '카드가 세로형이라 가로 사진을 올리면 좌우가 잘립니다. 세로 사진(4:5)으로 다시 올려 주세요.',
  },
  {
    q: '로그인이 자꾸 풀려요.',
    a: '보안을 위해 로그인 후 24시간이 지나면 자동으로 로그아웃됩니다. 다시 로그인해 주세요.',
  },
  {
    q: '잘못 삭제했어요.',
    a: '삭제한 자료는 복구되지 않습니다. 퇴사·휴직 등 잠시 내리는 경우에는 삭제 대신 “비활성”을 사용해 주세요.',
  },
];

function Section({
  no,
  title,
  children,
}: {
  no: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-white rounded-xl shadow-sm p-6 md:p-8">
      <div className="flex items-center gap-3 mb-5">
        <span className="w-8 h-8 rounded-lg bg-[#26D07C] text-white font-bold flex items-center justify-center shrink-0">
          {no}
        </span>
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
      </div>
      <div className="text-gray-700 leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

function Step({ no, children }: { no: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="w-6 h-6 rounded-full bg-gray-100 text-gray-700 text-sm font-semibold flex items-center justify-center shrink-0 mt-0.5">
        {no}
      </span>
      <span>{children}</span>
    </li>
  );
}

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <p className="bg-[#26D07C]/10 text-gray-800 px-4 py-3 rounded-lg text-sm">
      {children}
    </p>
  );
}

export default function GuidePage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">사용 가이드</h1>
        <p className="text-gray-600 mt-1">
          디자이너 등록·수정 방법을 순서대로 안내합니다.
        </p>
      </div>

      <div className="max-w-4xl space-y-6">
        <Section no={1} title="로그인">
          <ul className="space-y-2">
            <Step no={1}>
              주소창에 <b>atlanc.co.kr/admin</b> 을 입력합니다.
            </Step>
            <Step no={2}>전달받은 아이디와 비밀번호를 입력해 로그인합니다.</Step>
            <Step no={3}>
              왼쪽 메뉴에서 <b>디자이너 관리</b> 를 누르면 등록된 디자이너 목록이
              나옵니다.
            </Step>
          </ul>
          <Tip>
            로그인 후 24시간이 지나면 자동으로 로그아웃됩니다. 다시 로그인하시면
            됩니다.
          </Tip>
        </Section>

        <Section no={2} title="디자이너 새로 등록하기">
          <ul className="space-y-2">
            <Step no={1}>
              왼쪽 메뉴 <b>디자이너 관리</b> → 오른쪽 위{' '}
              <b className="text-[#26D07C]">디자이너 추가</b> 버튼을 누릅니다.
            </Step>
            <Step no={2}>
              맨 위에서 <b>지점</b>(신사점 / 건대점 / 왕십리점 / 더 블랙)을 먼저 선택합니다.
            </Step>
            <Step no={3}>
              이름·직급을 입력하고 <b>이미지 선택</b> 으로 프로필 사진을 올립니다.
              업로드가 끝나면 아래에 미리보기가 나타납니다.
            </Step>
            <Step no={4}>
              인스타그램·예약·유튜브 주소와 소개 문구를 입력합니다.
            </Step>
            <Step no={5}>
              맨 아래 <b>디자이너 추가</b> 버튼을 누르면 저장되고, 사이트에 바로
              반영됩니다.
            </Step>
          </ul>
          <Tip>
            사진을 올리기 전에는 저장 버튼이 눌리지 않습니다. 미리보기가 보이는지
            확인해 주세요.
          </Tip>
        </Section>

        <Section no={3} title="입력 항목 설명">
          <p className="text-sm text-gray-500">
            <span className="text-red-500 font-semibold">*</span> 표시는 반드시
            입력해야 하는 항목입니다.
          </p>
          <div className="overflow-x-auto -mx-2 px-2">
            <table className="w-full min-w-[520px] border-t border-gray-200">
              <tbody className="divide-y divide-gray-100">
                {fields.map((f) => (
                  <tr key={f.name} className="align-top">
                    <th className="py-3 pr-4 text-left font-semibold text-gray-900 whitespace-nowrap w-40">
                      {f.name}
                      {f.required && (
                        <span className="text-red-500 ml-0.5">*</span>
                      )}
                    </th>
                    <td className="py-3 text-gray-700 text-sm leading-relaxed">
                      {f.desc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section no={4} title="사진 준비 요령">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <b>세로 사진</b>을 사용해 주세요. 카드가 세로형(가로 284 × 세로 360)
              이라 가로 사진은 좌우가 잘립니다.
            </li>
            <li>
              권장 크기는 <b>가로 568 × 세로 720 픽셀 이상</b>(4:5 비율)입니다.
            </li>
            <li>
              파일 형식은 <b>JPG · PNG · WebP</b>, 용량은 <b>5MB 이하</b>만
              올라갑니다.
            </li>
            <li>인물이 사진 가운데에 오도록 잘라서 올리면 가장 깔끔합니다.</li>
          </ul>
          <Tip>
            휴대폰 사진은 대부분 5MB를 넘습니다. 카카오톡으로 “일반 화질”로 보낸
            뒤 내려받으면 용량이 줄어듭니다.
          </Tip>
        </Section>

        <Section no={5} title="수정 · 순서 변경 · 숨김 · 삭제">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <b>수정</b> — 목록에서 해당 디자이너 줄의 <b>수정</b> 버튼을 누르면
              등록 때와 같은 화면이 열립니다. 내용을 고치고{' '}
              <b>수정 완료</b> 를 누릅니다.
            </li>
            <li>
              <b>순서 바꾸기</b> — 수정 화면의 <b>표시 순서</b> 숫자를 바꿉니다.
              숫자가 낮을수록 앞에 나옵니다. (0 → 1 → 2 …)
            </li>
            <li>
              <b>잠시 내리기</b> — 목록의 상태 배지(<b>활성</b>/<b>비활성</b>)를
              클릭하면 바로 전환됩니다. 비활성으로 두면 사이트에서만 숨겨지고
              자료는 그대로 남습니다.
            </li>
            <li>
              <b>삭제</b> — 완전히 지웁니다. <b>복구할 수 없습니다.</b>
            </li>
          </ul>
          <Tip>
            퇴사·휴직처럼 다시 올릴 가능성이 있으면 삭제 대신 <b>비활성</b> 을
            사용해 주세요.
          </Tip>
        </Section>

        <Section no={6} title="지점 탭">
          <p>
            디자이너 관리 화면 위쪽의 <b>신사점 · 건대점 · 왕십리점 · 더 블랙</b> 탭으로
            지점별 목록을 볼 수 있습니다. 탭 옆 숫자는 해당 지점에 등록된
            인원수입니다.
          </p>
          <p>
            지점을 잘못 등록했다면 <b>수정</b> 화면에서 지점을 다시 선택하면
            옮겨집니다.
          </p>
        </Section>

        <Section no={7} title="사이트 반영 확인">
          <p>
            저장하면 <b>즉시</b> 홈페이지에 반영됩니다.{' '}
            <Link
              href="/designers"
              target="_blank"
              className="text-[#26D07C] font-medium hover:underline"
            >
              atlanc.co.kr/designers
            </Link>{' '}
            를 새 탭에서 열어 확인해 주세요.
          </p>
          <p>
            화면이 그대로라면 브라우저 새로고침(윈도우 <b>Ctrl</b> + <b>Shift</b>{' '}
            + <b>R</b> / 맥 <b>⌘</b> + <b>Shift</b> + <b>R</b>)을 해 주세요.
          </p>
        </Section>

        <Section no={8} title="지점 관리">
          <p>
            메인 페이지 <b>LOCATION</b> 에 보이는 지점은 왼쪽 메뉴{' '}
            <b>지점 관리</b> 에서 추가하고 수정합니다.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>호점, 지점명, 영업시간, 사진, 표시 순서를 바꿀 수 있습니다.</li>
            <li>
              잠시 숨길 때는 상태 배지를 눌러 <b>비활성</b>으로 바꿉니다.
            </li>
          </ul>
        </Section>

        <Section no={9} title="가맹 문의 확인">
          <p>
            홈페이지 가맹 문의 폼으로 접수된 내용은 왼쪽 메뉴{' '}
            <b>가맹 문의</b> 에서 확인합니다.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              상태를 <b>대기중 → 연락완료 → 완료</b>(또는 취소)로 바꿔 진행 상황을
              관리할 수 있습니다.
            </li>
            <li>문의를 클릭하면 상세 화면에서 메모를 남길 수 있습니다.</li>
          </ul>
        </Section>

        <Section no={10} title="자주 묻는 문제">
          <div className="divide-y divide-gray-100">
            {faq.map((item) => (
              <div key={item.q} className="py-4 first:pt-0 last:pb-0">
                <p className="font-semibold text-gray-900">Q. {item.q}</p>
                <p className="text-gray-700 mt-1.5">A. {item.a}</p>
              </div>
            ))}
          </div>
        </Section>

        <div className="bg-gray-900 rounded-xl p-6 md:p-8 text-gray-300">
          <h2 className="text-white font-bold text-lg mb-2">도움이 필요하시면</h2>
          <p className="text-sm leading-relaxed">
            사용 중 막히는 부분이 있으면 웹닷으로 연락 주세요. 화면 캡처를 함께
            보내 주시면 더 빠르게 확인해 드릴 수 있습니다.
          </p>
          <p className="text-sm mt-3">
            웹닷 · <a href="mailto:webdotcokr@gmail.com" className="text-[#26D07C] hover:underline">webdotcokr@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
