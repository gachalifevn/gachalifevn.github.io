import { INVITE_URL, HAS_INVITE, SITE_NAME } from './config.js'
import ThemeToggle from './ThemeToggle.jsx'
import DiscordWidget from './DiscordWidget.jsx'

const features = [
  { icon: '👗', title: 'Khoe OC', text: 'Đăng nhân vật bạn thiết kế, nhận lời khen và góp ý từ những người cùng sở thích.' },
  { icon: '💾', title: 'Share code OC', text: 'Chia sẻ code OC của chính bạn và tìm code đẹp từ các thành viên khác.' },
  { icon: '🎬', title: 'GLMV & mini-movie', text: 'Đăng video Gacha Life Music Video, mini-movie và nhận người xem thật.' },
  { icon: '🖼️', title: 'Edit & art', text: 'Khu dành cho edit, fanart và các tác phẩm sáng tạo, luôn ghi credit rõ ràng.' },
  { icon: '📖', title: 'Góp ý kịch bản', text: 'Đang viết cốt truyện cho mini-movie? Nhờ mọi người góp ý một cách lịch sự, xây dựng.' },
  { icon: '🤝', title: 'Tìm bạn collab', text: 'Gặp người vẽ, người lồng tiếng, người dựng video để cùng làm dự án.' },
  { icon: '🎉', title: 'Sự kiện & thử thách', text: 'Thử thách sáng tạo theo tuần và sự kiện theo mùa, ai cũng tham gia được.' },
  { icon: '🎧', title: 'Voice chill', text: 'Phòng voice để trò chuyện, vẽ cùng nhau hoặc nghe nhạc thư giãn.' },
]

const steps = [
  { title: 'Bấm nút tham gia', text: 'Mở link mời Discord. Nếu chưa có tài khoản, Discord sẽ hướng dẫn tạo (cần đủ 13 tuổi).' },
  { title: 'Đọc luật server', text: 'Luật ngắn gọn, dễ hiểu. Đây là cách mọi người giữ cộng đồng thân thiện.' },
  { title: 'Chọn đúng độ tuổi', text: 'Chọn nhóm 13-15, 16-17 hoặc 18+ để mở khóa các kênh. Chúng mình không hỏi giấy tờ hay ảnh cá nhân.' },
  { title: 'Đăng OC đầu tiên', text: 'Ghé khu khoe OC, chào mọi người và chia sẻ nhân vật của bạn.' },
]

const safety = [
  { icon: '🌸', title: 'Dành cho 13+', text: 'Theo quy định của Discord, chỉ nhận thành viên từ 13 tuổi trở lên.' },
  { icon: '🚫', title: 'Nói không với nội dung 18+', text: 'Không Gacha Heat, không nội dung gợi dục, không máu me hay kinh dị quá mức.' },
  { icon: '©️', title: 'Tôn trọng bản quyền', text: 'Không lấy OC, edit hay art của người khác. Luôn ghi credit tác giả.' },
  { icon: '🛡️', title: 'Có Staff trực và hỗ trợ', text: 'Có hệ thống ticket để báo cáo, hỏi đáp và khiếu nại. Staff không bao giờ xin giấy tờ hay thông tin cá nhân.' },
]

const faqs = [
  {
    q: 'Tham gia server có mất phí không?',
    a: 'Không. Server hoàn toàn miễn phí. Chúng mình không bán quyền lợi hay yêu cầu thanh toán để tham gia.',
  },
  {
    q: 'Mình chưa đủ 13 tuổi thì có tham gia được không?',
    a: 'Rất tiếc là chưa. Discord quy định người dùng phải từ 13 tuổi trở lên, nên server không nhận thành viên dưới độ tuổi này. Hẹn gặp bạn khi bạn đủ tuổi nhé.',
  },
  {
    q: 'Server này có phải của Lunime, nhà phát hành Gacha Life không?',
    a: 'Không. Gacha Life Community Vietnam là cộng đồng do người hâm mộ Việt Nam lập nên và hoạt động độc lập, không thuộc, không liên kết và không được bảo trợ bởi Lunime Inc.',
  },
  {
    q: 'Mình chưa biết dùng Discord thì sao?',
    a: 'Không sao cả. Discord giống một nhóm chat chia thành nhiều phòng nhỏ theo chủ đề, dùng được trên điện thoại lẫn máy tính. Khi vào server, mọi người sẽ hướng dẫn bạn từng bước.',
  },
  {
    q: 'Có cần gửi giấy tờ hay ảnh cá nhân để xác minh tuổi không?',
    a: 'Không bao giờ. Bạn chỉ cần chọn đúng độ tuổi của mình. Staff không yêu cầu giấy tờ, ảnh mặt hay thông tin cá nhân, và nếu ai yêu cầu như vậy, hãy báo ngay cho Admin.',
  },
  {
    q: 'Mình có thể đăng OC hoặc edit của người khác không?',
    a: 'Chỉ khi tác giả cho phép rõ ràng, và bạn phải ghi credit. Việc lấy tác phẩm của người khác nhận là của mình sẽ bị xử lý theo luật server.',
  },
]

function JoinButton({ children = 'Tham gia server Discord', variant = 'primary' }) {
  const external = HAS_INVITE
  return (
    <a
      className={`btn ${variant}`}
      href={INVITE_URL}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#noi-dung">
        Bỏ qua tới nội dung
      </a>

      <header className="top">
        <div className="wrap bar">
          <a className="brand" href="#top" aria-label={`${SITE_NAME} – trang chủ`}>
            <img src="icon.svg" alt="" width="40" height="40" />
            <span>Gacha Life VN</span>
          </a>
          <div className="bar-right">
            <nav aria-label="Điều hướng chính">
              <a href="#hoat-dong">Hoạt động</a>
              <a href="#an-toan">An toàn</a>
              <a href="#tham-gia">Cách tham gia</a>
              <a href="#hoi-dap">Hỏi đáp</a>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="noi-dung">
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow">Cộng đồng Gacha Việt Nam trên Discord</p>
              <h1>Gacha Life Community Vietnam</h1>
              <p className="lead">
                Nơi các bạn yêu <strong>Gacha Life</strong>, <strong>Gacha Club</strong> và <strong>Gacha Life 2</strong>{' '}
                cùng khoe OC, share code, làm GLMV, edit và kết bạn, trong một không gian lành mạnh và thân thiện.
              </p>
              <div className="cta">
                <JoinButton />
                <a className="btn ghost" href="#hoat-dong">
                  Xem server có gì
                </a>
              </div>
              <ul className="chips" aria-label="Điểm nổi bật">
                <li>🎀 Dành cho 13+</li>
                <li>🇻🇳 Cộng đồng Việt Nam</li>
                <li>🆓 Miễn phí</li>
              </ul>
            </div>
            <div className="hero-art">
              <img src="icon.svg" alt="Biểu tượng Gacha Life Community Vietnam: nhân vật chibi đội nón lá" width="360" height="360" />
            </div>
          </div>
        </section>

        <section className="block" id="hoat-dong" aria-labelledby="h-hoat-dong">
          <div className="wrap">
            <h2 id="h-hoat-dong">Bạn có thể làm gì ở đây?</h2>
            <p className="sub">Những khu vực dành riêng cho người làm sáng tạo Gacha.</p>
            <div className="grid">
              {features.map((f) => (
                <article className="card" key={f.title}>
                  <span className="ico" aria-hidden="true">
                    {f.icon}
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="block alt" id="an-toan" aria-labelledby="h-an-toan">
          <div className="wrap">
            <h2 id="h-an-toan">Một cộng đồng lành mạnh, an toàn</h2>
            <p className="sub">Chúng mình đặt sự an toàn của các thành viên, đặc biệt các bạn nhỏ tuổi, lên hàng đầu.</p>
            <div className="grid">
              {safety.map((s) => (
                <article className="card" key={s.title}>
                  <span className="ico" aria-hidden="true">
                    {s.icon}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="block" id="tham-gia" aria-labelledby="h-tham-gia">
          <div className="wrap">
            <h2 id="h-tham-gia">Tham gia chỉ với 4 bước</h2>
            <p className="sub">Chưa dùng Discord bao giờ cũng không sao, mọi người sẽ giúp bạn.</p>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="center">
              <JoinButton>Vào server ngay</JoinButton>
            </div>
            <DiscordWidget />
          </div>
        </section>

        <section className="block alt" id="hoi-dap" aria-labelledby="h-hoi-dap">
          <div className="wrap narrow">
            <h2 id="h-hoi-dap">Câu hỏi thường gặp</h2>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p>
            <strong>{SITE_NAME}</strong> là cộng đồng do người hâm mộ Việt Nam lập nên và hoạt động độc lập. Server{' '}
            <strong>không thuộc, không liên kết và không được bảo trợ</strong> bởi Lunime Inc. hay bất kỳ nhà phát triển
            nào.
          </p>
          <p>
            <em>Gacha Life</em>, <em>Gacha Club</em>, <em>Gacha Life 2</em> cùng tên gọi, nhân vật và thương hiệu liên
            quan là tài sản của Lunime Inc. hoặc chủ sở hữu hợp pháp. OC, edit, art và video do thành viên đăng thuộc về
            tác giả.
          </p>
          <p>
            Thành viên cần tuân thủ{' '}
            <a href="https://discord.com/terms" target="_blank" rel="noopener noreferrer">
              Điều khoản Dịch vụ
            </a>{' '}
            và{' '}
            <a href="https://discord.com/guidelines" target="_blank" rel="noopener noreferrer">
              Nguyên tắc Cộng đồng
            </a>{' '}
            của Discord.
          </p>
        </div>
      </footer>
    </>
  )
}
