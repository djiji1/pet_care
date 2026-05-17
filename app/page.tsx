import { EnvironmentSection } from "@/components/EnvironmentSection";

export default function Home() {
  return (
    <>
      <header className="topbar">
          <a className="brand" href="#top" aria-label="茸茸小屋首页">
            <span className="brand-mark">爪</span>
            <span>茸茸小屋</span>
          </a>
          <nav className="nav" aria-label="主导航">
            <a href="#services">服务</a>
            <a href="#environment">环境</a>
            <a href="#booking">预约</a>
            <a href="#prices">价格</a>
            <a href="#location">到店</a>
            <a className="nav-cta" href="#booking">立即预约</a>
          </nav>
        </header>
      
        <main id="top">
          <section className="hero" aria-label="宠物洗护店介绍">
            <div className="hero-inner">
              <p className="eyebrow">宠物洗护 · 精修造型 · 皮毛护理</p>
              <h1>让每一次洗澡，都变成安心的护理时光。</h1>
              <p className="hero-copy">茸茸小屋为猫咪和狗狗提供预约制洗护、造型修剪、皮肤观察与低刺激护理。独立洗护间、可视化流程、同城接送，让宠物干净，也让主人放心。</p>
              <div className="hero-actions">
                <a className="button" href="#booking">预约洗护</a>
                <a className="ghost-button" href="#prices">查看套餐</a>
              </div>
              <div className="hero-strip" aria-label="门店亮点">
                <div className="strip-item">
                  <strong>1 对 1</strong>
                  <span>专属洗护师全程陪伴</span>
                </div>
                <div className="strip-item">
                  <strong>低刺激</strong>
                  <span>按皮毛状态选择护理品</span>
                </div>
                <div className="strip-item">
                  <strong>可接送</strong>
                  <span>3 公里内预约接送</span>
                </div>
              </div>
            </div>
          </section>
      
          <section className="services" id="services">
            <div className="section-inner">
              <div className="section-head">
                <h2>洗护服务</h2>
                <p>从基础清洁到造型护理，每个项目都会记录宠物状态、毛发打结程度和皮肤观察结果。</p>
              </div>
              <div className="service-grid">
                <article className="service-card">
                  <div className="service-icon">浴</div>
                  <h3>基础沐浴</h3>
                  <p>洁耳、剪甲、脚底毛、肛门腺、吹干梳顺，适合日常清洁。</p>
                </article>
                <article className="service-card">
                  <div className="service-icon">剪</div>
                  <h3>造型精修</h3>
                  <p>根据品种、毛量和生活习惯设计造型，兼顾好看与好打理。</p>
                </article>
                <article className="service-card">
                  <div className="service-icon">护</div>
                  <h3>皮毛护理</h3>
                  <p>针对干燥、浮毛、打结和敏感肌，提供保湿、蓬松与舒缓方案。</p>
                </article>
                <article className="service-card">
                  <div className="service-icon">猫</div>
                  <h3>猫咪专场</h3>
                  <p>低噪设备、轻约束护理，减少应激，按猫咪情绪调整节奏。</p>
                </article>
              </div>
            </div>
          </section>
      
          <EnvironmentSection />
      
          <section className="booking" id="booking">
            <div className="section-inner booking-layout">
              <div className="booking-note">
                <h2>今天就给它留一个舒服的位置。</h2>
                <p>提交后门店会在营业时间内电话确认宠物体型、毛发状态和到店时间。急单可直接拨打电话。</p>
                <div className="hours">
                  <div><span>周一至周五</span><strong>10:00 - 20:00</strong></div>
                  <div><span>周末及节假日</span><strong>09:30 - 21:00</strong></div>
                  <div><span>客服电话</span><strong>010-8866-2026</strong></div>
                </div>
              </div>
              <form className="booking-form">
                <label>
                  主人姓名
                  <input type="text" name="owner" placeholder="例如：林女士" />
                </label>
                <label>
                  联系电话
                  <input type="tel" name="phone" placeholder="用于确认预约" />
                </label>
                <label>
                  宠物类型
                  <select name="pet">
                    <option>小型犬</option>
                    <option>中大型犬</option>
                    <option>短毛猫</option>
                    <option>长毛猫</option>
                  </select>
                </label>
                <label>
                  预约项目
                  <select name="service">
                    <option>基础沐浴</option>
                    <option>沐浴 + 造型</option>
                    <option>皮毛护理</option>
                    <option>猫咪专场</option>
                  </select>
                </label>
                <label>
                  期望日期
                  <input type="date" name="date" />
                </label>
                <label>
                  期望到店时间
                  <select name="time" defaultValue="">
                    <option value="" disabled>请选择到店时间</option>
                    <optgroup label="周一至周五">
                      <option>10:00 到店</option>
                      <option>10:30 到店</option>
                      <option>11:00 到店</option>
                      <option>11:30 到店</option>
                      <option>12:00 到店</option>
                      <option>12:30 到店</option>
                      <option>13:00 到店</option>
                      <option>13:30 到店</option>
                      <option>14:00 到店</option>
                      <option>14:30 到店</option>
                      <option>15:00 到店</option>
                      <option>15:30 到店</option>
                      <option>16:00 到店</option>
                      <option>16:30 到店</option>
                      <option>17:00 到店</option>
                      <option>17:30 到店</option>
                      <option>18:00 到店</option>
                      <option>18:30 到店</option>
                      <option>19:00 到店</option>
                      <option>19:30 到店</option>
                    </optgroup>
                    <optgroup label="周末及节假日">
                      <option>09:30 到店</option>
                      <option>10:00 到店</option>
                      <option>10:30 到店</option>
                      <option>11:00 到店</option>
                      <option>11:30 到店</option>
                      <option>12:00 到店</option>
                      <option>12:30 到店</option>
                      <option>13:00 到店</option>
                      <option>13:30 到店</option>
                      <option>14:00 到店</option>
                      <option>14:30 到店</option>
                      <option>15:00 到店</option>
                      <option>15:30 到店</option>
                      <option>16:00 到店</option>
                      <option>16:30 到店</option>
                      <option>17:00 到店</option>
                      <option>17:30 到店</option>
                      <option>18:00 到店</option>
                      <option>18:30 到店</option>
                      <option>19:00 到店</option>
                      <option>19:30 到店</option>
                      <option>20:00 到店</option>
                      <option>20:30 到店</option>
                    </optgroup>
                  </select>
                </label>
                <label className="span-2">
                  备注
                  <textarea name="note" placeholder="可填写宠物年龄、体重、是否怕水或是否需要接送"></textarea>
                </label>
                <button className="button span-2" type="button">提交预约</button>
              </form>
            </div>
          </section>
      
          <section className="prices" id="prices">
            <div className="section-inner">
              <div className="section-head">
                <h2>透明价格</h2>
                <p>最终价格会按体型、毛量、打结程度和特殊护理需求确认，进店前先沟通清楚。</p>
              </div>
              <div className="price-grid">
                <article className="price-card">
                  <h3>小型犬基础洗护</h3>
                  <div className="price"><strong>¥88</strong><span>起</span></div>
                  <ul>
                    <li>适合 8kg 内犬只</li>
                    <li>含洁耳剪甲和脚底毛</li>
                    <li>约 60 - 90 分钟</li>
                  </ul>
                </article>
                <article className="price-card">
                  <h3>全套造型精修</h3>
                  <div className="price"><strong>¥168</strong><span>起</span></div>
                  <ul>
                    <li>洗护后进行造型修剪</li>
                    <li>适合泰迪、比熊、雪纳瑞</li>
                    <li>赠送造型留档建议</li>
                  </ul>
                </article>
                <article className="price-card">
                  <h3>猫咪舒缓洗护</h3>
                  <div className="price"><strong>¥198</strong><span>起</span></div>
                  <ul>
                    <li>独立安静护理时段</li>
                    <li>低噪吹干和情绪观察</li>
                    <li>长毛猫可加选开结护理</li>
                  </ul>
                </article>
              </div>
            </div>
          </section>
      
          <section className="process">
            <div className="section-inner">
              <div className="section-head">
                <h2>护理流程</h2>
                <p>我们把流程拆得清楚，是为了让宠物少紧张，也让主人知道每一步为什么做。</p>
              </div>
              <div className="steps">
                <article className="step">
                  <h3>到店评估</h3>
                  <p>查看毛结、皮肤和情绪状态，确认是否适合当天洗护。</p>
                </article>
                <article className="step">
                  <h3>温和清洁</h3>
                  <p>控温冲洗，按皮毛状态选择洗护产品，避免过度清洁。</p>
                </article>
                <article className="step">
                  <h3>吹干梳理</h3>
                  <p>分层吹干并梳开浮毛，减少潮湿残留和皮肤不适。</p>
                </article>
                <article className="step">
                  <h3>护理反馈</h3>
                  <p>交付护理记录，提示耳朵、脚掌、皮肤等后续观察点。</p>
                </article>
              </div>
            </div>
          </section>
      
          <section className="reviews">
            <div className="section-inner">
              <div className="section-head">
                <h2>主人反馈</h2>
                <p>稳定的手法和可沟通的细节，是回头客最常提到的原因。</p>
              </div>
              <div className="review-grid">
                <article className="review-card">
                  <div className="stars">★★★★★</div>
                  <h3>“修完很清爽”</h3>
                  <p>家里的比熊以前洗澡很抗拒，这次出来状态很好，造型也不夸张，回家好打理。</p>
                </article>
                <article className="review-card">
                  <div className="stars">★★★★★</div>
                  <h3>“猫咪没有炸毛”</h3>
                  <p>洗护师会先观察情绪，中途也发了照片。长毛猫吹得很透，香味不刺鼻。</p>
                </article>
                <article className="review-card">
                  <div className="stars">★★★★★</div>
                  <h3>“价格说得清楚”</h3>
                  <p>进店前先看毛结情况再报价，没有临时加项。护理建议也很实用。</p>
                </article>
              </div>
            </div>
          </section>
      
          <section className="location" id="location">
            <div className="section-inner">
              <div>
                <h2>欢迎到店，也可以预约接送。</h2>
                <p>门店位于北京市海淀区中关村南路 3 号，中关村医院斜对面。到店前 10 分钟来电，我们会提前准备独立洗护间。</p>
                <a className="button" href="tel:01088662026">电话咨询</a>
                <div className="contact-list">
                  <div><strong>地址：</strong>北京市海淀区中关村南路 3 号</div>
                  <div><strong>微信：</strong>RongRongPetCare</div>
                  <div><strong>方位：</strong>中关村医院斜对面，靠近中关村南路沿街位置</div>
                  <div><strong>接送：</strong>海淀中关村周边 3 公里内可约，雨天请提前 2 小时确认</div>
                </div>
              </div>
              <div className="map-panel" aria-label="门店位置示意">
                <div className="map-art">
                  <img src="/assets/cute-zhongguancun-map.png" alt="中关村南路3号茸茸小屋位置插画地图" />
                  <span className="pin" aria-hidden="true"></span>
                  <div className="map-label">茸茸小屋<br /><span>中关村南路 3 号 · 中关村医院斜对面</span></div>
                </div>
              </div>
            </div>
          </section>
        </main>
      
        <footer>
          © 2026 茸茸小屋宠物洗护 · 预约制服务 · 请携带免疫记录到店
        </footer>
    </>
  );
}
