import Breadcrumb from '@/components/common/Breadcrumb';
import { site, tel } from '@/config/site';

export default function RecruitmentPage() {
  const jobs = [
    {
      id: 'ks-giam-sat',
      title: 'Kỹ Sư Xây Dựng Giám Sát Hiện Trường',
      quantity: '02 người',
      salary: '10 – 18 triệu (Thỏa thuận theo năng lực)',
      experience: '1 – 3 năm kinh nghiệm thi công nhà dân dụng, cải tạo',
      location: 'Hà Nội (Các công trình trên địa bàn nội thành)',
      description: [
        'Trực tiếp giám sát tiến độ, kỹ thuật và an toàn lao động tại các công trình cải tạo, xây mới.',
        'Đo đạc, bóc tách khối lượng vật tư, lập kế hoạch yêu cầu cấp vật tư theo từng giai đoạn.',
        'Quản lý và điều phối các đội thợ thi công (nề, thạch cao, sơn bả, điện nước...).',
        'Nghiệm thu khối lượng và chất lượng công việc với chủ nhà và ban chỉ huy công trình.',
      ],
      requirements: [
        'Tốt nghiệp Cao đẳng/Đại học chuyên ngành Xây dựng dân dụng & công nghiệp.',
        'Nhiệt tình, trung thực, có trách nhiệm cao và khả năng xử lý tình huống linh hoạt tại công trường.',
        'Có phương tiện đi lại để di chuyển giữa các công trình.',
      ],
    },
    {
      id: 'kts-thiet-ke',
      title: 'Kiến Trúc Sư Thiết Kế Nội Thất & Kiến Trúc',
      quantity: '01 người',
      salary: '10 – 16 triệu + Thưởng dự án',
      experience: 'Ưu tiên ứng viên có kinh nghiệm, nhận đào tạo ứng viên mới ra trường năng động',
      location: 'Văn phòng HOMEHANOI tại Hà Nội',
      description: [
        'Khảo sát hiện trạng cùng kỹ sư để nắm bắt nhu cầu và ý tưởng của khách hàng.',
        'Lên phương án mặt bằng công năng 2D (AutoCAD) và phối cảnh 3D (SketchUp / 3ds Max).',
        'Khai triển hồ sơ bản vẽ kỹ thuật thi công chi tiết cho đội thợ và xưởng gỗ.',
        'Phối hợp giám sát tác giả trong quá trình thi công hoàn thiện nội thất.',
      ],
      requirements: [
        'Sử dụng thành thạo AutoCAD, SketchUp/3ds Max, Photoshop hoặc phần mềm render tương đương.',
        'Tư duy thẩm mỹ tốt, nắm vững vật liệu nội thất (gỗ MDF, nhôm kính, đá, gạch...).',
        'Có tinh thần cầu tiến, ham học hỏi và gắn bó lâu dài.',
      ],
    },
    {
      id: 'ke-toan-noi-bo',
      title: 'Nhân Viên Kế Toán Nội Bộ & Vật Tư',
      quantity: '01 người',
      salary: '8 – 12 triệu (Theo năng lực)',
      experience: 'Không yêu cầu kinh nghiệm (Được đào tạo bài bản)',
      location: 'Văn phòng công ty tại Hà Nội',
      description: [
        'Theo dõi thu chi, công nợ khách hàng và nhà cung cấp vật liệu xây dựng.',
        'Lập phiếu nhập - xuất vật tư, đối chiếu khối lượng vật tư với kỹ sư công trường.',
        'Soạn thảo hợp đồng thi công và lưu trữ hồ sơ thanh quyết toán dự án.',
        'Thực hiện các công việc hành chính nội bộ khác theo yêu cầu của Ban Giám đốc.',
      ],
      requirements: [
        'Tốt nghiệp Trung cấp, Cao đẳng hoặc Đại học chuyên ngành Kế toán, Tài chính.',
        'Cẩn thận, tỉ mỉ, trung thực, thành thạo Excel và Word.',
      ],
    },
  ];

  const benefits = [
    'Mức thu nhập cạnh tranh, thưởng theo tiến độ và hiệu quả từng công trình.',
    'Được đóng BHXH, BHYT đầy đủ theo quy định của Pháp luật sau thời gian thử việc.',
    'Môi trường làm việc trẻ trung, năng động, đồng nghiệp thân thiện, hỗ trợ tối đa.',
    'Được đào tạo nâng cao chuyên môn từ các kỹ sư và kiến trúc sư có hơn 10 năm kinh nghiệm.',
    'Thưởng các ngày lễ, Tết, sinh nhật, du lịch định kỳ hàng năm cùng công ty.',
  ];

  return (
    <div className="recruitment-page">
      <Breadcrumb items={[{ label: 'Tuyển Dụng' }]} />

      {/* Hero Header */}
      <section style={{ background: '#fdfaf3', borderLeft: '4px solid var(--c-primary)', padding: '26px 24px', borderRadius: '8px', marginBottom: '28px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px', color: '#111' }}>
          Tuyển Dụng Nhân Sự – Gia Nhập Đội Ngũ HOMEHANOI
        </h1>
        <p style={{ fontSize: '15px', color: '#555', margin: 0, lineHeight: 1.7 }}>
          Công ty TNHH Xây Dựng và Cải Tạo HOMEHANOI liên tục tìm kiếm những đồng đội đam mê, trách nhiệm để cùng kiến tạo những công trình chất lượng tại Thủ đô!
        </p>
      </section>

      {/* Benefits Section */}
      <section style={{ background: '#fff', border: '1px solid var(--c-border)', borderRadius: '10px', padding: '24px', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px', color: '#111' }}>
          Quyền Lợi Chung Cho Nhân Sự HOMEHANOI
        </h2>
        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
          {benefits.map((b, i) => (
            <li key={i} style={{ fontSize: '14px', color: '#444', display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <span style={{ color: 'var(--c-primary)', fontWeight: 'bold', fontSize: '16px' }}>✓</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Jobs List */}
      <section style={{ marginBottom: '36px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '20px', color: '#111' }}>
          Các Vị Trí Đang Tuyển Dụng
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {jobs.map((job) => (
            <div key={job.id} style={{ background: '#fff', border: '1px solid var(--c-border)', borderRadius: '10px', padding: '24px', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '14px', borderBottom: '1px solid #f0f0f0', paddingBottom: '14px' }}>
                <div>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#111', margin: '0 0 6px' }}>{job.title}</h3>
                  <span style={{ color: '#d32f2f', fontWeight: 700, fontSize: '15px' }}>Mức lương: {job.salary}</span>
                </div>
                <span style={{ background: '#fef5d8', color: '#000', padding: '6px 14px', borderRadius: '4px', fontSize: '13px', fontWeight: 600 }}>
                  Số lượng: {job.quantity}
                </span>
              </div>

              <div style={{ fontSize: '14px', color: '#666', marginBottom: '16px' }}>
                <div><strong>Kinh nghiệm:</strong> {job.experience}</div>
                <div style={{ marginTop: '4px' }}><strong>Địa điểm làm việc:</strong> {job.location}</div>
              </div>

              {/* Description */}
              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '8px', color: '#222' }}>Mô tả công việc:</h4>
                <ul style={{ paddingLeft: '18px', listStyleType: 'disc' }}>
                  {job.description.map((d, i) => (
                    <li key={i} style={{ fontSize: '14px', color: '#444', marginBottom: '4px', lineHeight: 1.6 }}>{d}</li>
                  ))}
                </ul>
              </div>

              {/* Requirements */}
              <div style={{ marginBottom: '18px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '8px', color: '#222' }}>Yêu cầu ứng viên:</h4>
                <ul style={{ paddingLeft: '18px', listStyleType: 'disc' }}>
                  {job.requirements.map((r, i) => (
                    <li key={i} style={{ fontSize: '14px', color: '#444', marginBottom: '4px', lineHeight: 1.6 }}>{r}</li>
                  ))}
                </ul>
              </div>

              <div style={{ background: '#fafafa', padding: '14px 16px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                <span style={{ fontSize: '13px', color: '#555' }}>
                  Hạn nộp hồ sơ: <strong>Tuyển dụng liên tục trong năm</strong>
                </span>
                <a className="btn" href={`mailto:${site.email}?subject=Ứng tuyển vị trí ${encodeURIComponent(job.title)}`} style={{ padding: '8px 18px', fontSize: '13px' }}>
                  Nộp Hồ Sơ Ngay
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact HR Section */}
      <section style={{ background: '#fdfaf3', border: '1px solid #f2e4c0', borderRadius: '10px', padding: '24px', textAlign: 'center' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '10px' }}>
          Cách Thức Nộp Hồ Sơ Trực Tiếp
        </h3>
        <p style={{ fontSize: '14px', color: '#555', marginBottom: '14px' }}>
          Ứng viên gửi CV qua Email: <strong>{site.email}</strong> hoặc liên hệ hotline nhân sự:
        </p>
        <p style={{ fontSize: '20px', fontWeight: 700, color: '#d32f2f', margin: '0 0 16px' }}>
          098.460.1683 – 0915.62.2929
        </p>
        <p style={{ fontSize: '13px', color: '#777', margin: 0 }}>
          Địa chỉ nộp hồ sơ phỏng vấn: {site.addressFull}
        </p>
      </section>
    </div>
  );
}

