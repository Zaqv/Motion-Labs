#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
mod update;
use eframe::egui::{self, Color32, Rect, Stroke, Vec2};
use serde::Deserialize;
use std::sync::mpsc::{self, Receiver};
use std::time::{Instant, SystemTime, UNIX_EPOCH};
use discord_rich_presence::{activity, DiscordIpc, DiscordIpcClient};

#[derive(Clone, Deserialize)]
struct Entry { title: String, desc: String, brief: String }
#[derive(Clone, Deserialize)]
struct Effect { kind: String, en: Entry, pt: Entry, es: Entry }
struct App {
    effects: Vec<Effect>, lang: usize, selected: Option<usize>, search: String,
    started: Instant, timestamp: i64, rpc: Option<DiscordIpcClient>, last_rpc: String,
    retry: f64, rx: Receiver<update::Status>, loading: bool, phase: String, progress: f32,
    value: f32, velocity: f32, active: bool, clicks: u32, last_frame: f64,
    portrait: Vec<(f32,f32,Color32)>, typed: String,
}
const BG: Color32 = Color32::from_rgb(44,79,158);
const CARD: Color32 = Color32::from_rgb(10,10,12);
const ACC: Color32 = Color32::from_rgb(125,162,255);
const WHITE: Color32 = Color32::from_rgb(238,240,244);
impl App {
    fn new() -> Self {
        let (tx,rx) = mpsc::channel();
        std::thread::spawn(move || update::check(tx));
        let img = image::load_from_memory(include_bytes!("../assets/portrait.png")).unwrap().to_rgba8();
        let mut portrait = vec![];
        for y in (0..img.height()).step_by(9) { for x in (0..img.width()).step_by(9) {
            let p=img.get_pixel(x,y); if p[3]>100 {
                portrait.push((x as f32/img.width() as f32,y as f32/img.height() as f32,Color32::from_rgb(p[0],p[1],p[2])));
            }
        }}
        Self { effects:serde_json::from_str(include_str!("effects.json")).unwrap(), lang:1,
            selected:None,search:String::new(),started:Instant::now(),
            timestamp:SystemTime::now().duration_since(UNIX_EPOCH).unwrap().as_secs() as i64,
            rpc:None,last_rpc:String::new(),retry:0.,rx,loading:true,phase:"Verificando atualizações…".into(),
            progress:0.,value:0.,velocity:0.,active:false,clicks:0,last_frame:0.,portrait,typed:String::new() }
    }
    fn entry(&self, i:usize) -> &Entry {
        let e=&self.effects[i]; match self.lang {0=>&e.en,2=>&e.es,_=>&e.pt}
    }
    fn tr<'a>(&self,en:&'a str,pt:&'a str,es:&'a str)->&'a str {
        match self.lang {0=>en,2=>es,_=>pt}
    }
    fn presence(&mut self, now:f64) {
        let detail=self.selected.map(|i|self.entry(i).title.clone()).unwrap_or_else(||self.tr("Idle","Inativo","Inactivo").into());
        let state=if self.selected.is_some() {self.tr("Viewing effect","Vendo efeito","Viendo efecto")} else {""};
        let key=format!("{detail}|{state}");
        if key==self.last_rpc || now<self.retry {return}
        self.retry=now+10.;
        if self.rpc.is_none() {
            let mut c=DiscordIpcClient::new("1585522709973172309");
            if c.connect().is_err() {return} self.rpc=Some(c);
        }
        let mut a=activity::Activity::new().details(&detail)
            .timestamps(activity::Timestamps::new().start(self.timestamp))
            .assets(activity::Assets::new().large_image("https://i.postimg.cc/XG9gWTKQ/mascote-neutro-padronizado.png"));
        if !state.is_empty() {a=a.state(state)}
        if self.rpc.as_mut().unwrap().set_activity(a).is_ok() {self.last_rpc=key} else {self.rpc=None}
    }
    fn demo(&mut self, ui:&mut egui::Ui, index:usize) {
        let kind=self.effects[index].kind.clone();
        let (r,response)=ui.allocate_exact_size(Vec2::new(ui.available_width().max(100.),260.),egui::Sense::click_and_drag());
        let p=ui.painter_at(r); p.rect_filled(r,12,Color32::from_rgb(4,4,5));
        let c=r.center(); let pointer=response.hover_pos().unwrap_or(c);
        if response.clicked() {self.active=!self.active;self.clicks+=1;}
        let dt=(ui.input(|i|i.time)-self.last_frame).clamp(0.,0.032) as f32;
        let target=if response.is_pointer_button_down_on(){1.}else{0.};
        self.velocity+=(420.*(target-self.value)-11.*self.velocity)*dt;
        self.value+=self.velocity*dt;
        let a=self.started.elapsed().as_secs_f32();
        match kind.as_str() {
            "portrait" => {
                let side=r.height()*0.92;
                for &(x,y,col) in &self.portrait {
                    let pos=c+Vec2::new((x-0.5)*side,(y-0.5)*side);
                    let d=pos-pointer; let len=d.length().max(1.);
                    let pos=if response.hovered() && len<75. {pos+d/len*(75.-len)*0.7}else{pos};
                    p.circle_filled(pos,1.05,col);
                }
            }
            "tabs" => {
                for (i,label) in ["Day","Week","Month"].iter().enumerate() {
                    let q=Rect::from_center_size(c+Vec2::new((i as f32-1.)*78.,0.),Vec2::new(74.,44.));
                    p.rect_filled(q,12,if self.clicks as usize%3==i {ACC}else{Color32::from_gray(35)});
                    p.text(q.center(),egui::Align2::CENTER_CENTER,label,egui::FontId::proportional(14.),WHITE);
                }
            }
            "toggle" => {
                p.rect_filled(Rect::from_center_size(c,Vec2::new(100.,44.)),22,if self.active{ACC}else{Color32::from_gray(45)});
                p.circle_filled(c+Vec2::new(if self.active{27.}else{-27.},0.),17.,WHITE);
            }
            "typing" => {
                ui.put(Rect::from_center_size(c+Vec2::new(0.,30.),Vec2::new(220.,32.)),
                    egui::TextEdit::singleline(&mut self.typed).hint_text("Type here"));
                p.text(c-Vec2::new(0.,25.),egui::Align2::CENTER_CENTER,&self.typed,
                    egui::FontId::proportional(22.),WHITE);
            }
            "search" => {
                if self.active {
                    ui.put(Rect::from_center_size(c,Vec2::new(220.,38.)),egui::TextEdit::singleline(&mut self.typed).hint_text("Search"));
                } else {
                    p.circle_stroke(c,15.,Stroke::new(3.,WHITE));
                    p.line_segment([c+Vec2::new(11.,11.),c+Vec2::new(23.,23.)],Stroke::new(3.,WHITE));
                }
            }
            "menu" => {
                let labels=if self.active {vec!["Open","Duplicate","Share"]}else{vec!["Menu"]};
                for (i,label) in labels.iter().enumerate() {
                    let q=Rect::from_center_size(c+Vec2::new(0.,(i as f32-(labels.len()-1) as f32/2.)*43.),Vec2::new(145.,38.));
                    p.rect_filled(q,10,Color32::from_gray(40));
                    p.text(q.center(),egui::Align2::CENTER_CENTER,label,egui::FontId::proportional(16.),WHITE);
                }
            }
            "heart" => {
                let points=(0..120).map(|i|{
                    let t=i as f32*std::f32::consts::TAU/120.;
                    c+Vec2::new(3.*16.*t.sin().powi(3),-3.*(13.*t.cos()-5.*(2.*t).cos()-2.*(3.*t).cos()-(4.*t).cos()))
                }).collect::<Vec<_>>();
                p.add(egui::Shape::convex_polygon(points,if self.active{Color32::from_rgb(255,93,125)}else{Color32::from_gray(55)},Stroke::new(1.,WHITE)));
            }
            "balloon" => {
                let x=if response.hovered(){(pointer.x-c.x)*0.35}else{(a*2.).sin()*12.};
                let q=c+Vec2::new(x,0.);
                p.line_segment([q+Vec2::new(0.,32.),c+Vec2::new(0.,90.)],Stroke::new(1.,WHITE));
                p.circle_filled(q,34.,ACC);
            }
            "progress" | "hold" | "filling" | "skeleton" => {
                let f=if response.is_pointer_button_down_on(){((a*0.7)%1.).max(0.)}else if self.active{1.}else{0.};
                let q=Rect::from_center_size(c,Vec2::new(210.,28.));
                p.rect_filled(q,14,Color32::from_gray(40));
                p.rect_filled(Rect::from_min_size(q.min,Vec2::new(q.width()*f,q.height())),12,ACC);
                p.text(c+Vec2::new(0.,40.),egui::Align2::CENTER_CENTER,format!("{:.0}%",f*100.),egui::FontId::proportional(16.),WHITE);
            }
            "spotlight" | "parallax" | "exploded" => {
                for i in 0..5 { let offset=if response.hovered(){(pointer-c)*(i as f32+1.)*0.13}else{Vec2::ZERO};
                    let q=Rect::from_center_size(c+offset+Vec2::new(i as f32*5.,i as f32*5.),Vec2::new(150.-i as f32*15.,110.-i as f32*12.));
                    p.rect_filled(q,12,Color32::from_rgb(35+i*15,50+i*18,95+i*25)); }
            }
            _ => {
                let offset=if kind=="magnet" && response.hovered(){(pointer-c)*0.4}else{Vec2::ZERO};
                let size=Vec2::new(180.*(1.+self.value*0.08),54.*(1.-self.value*0.16));
                let q=Rect::from_center_size(c+offset,size);
                p.rect_filled(q,14,WHITE);
                p.text(q.center(),egui::Align2::CENTER_CENTER,if self.active{"✓"}else{"Press"},egui::FontId::proportional(18.),CARD);
                if self.value.abs()>0.01 {p.rect_stroke(q.expand(self.value.abs()*12.),16,Stroke::new(1.,ACC),egui::StrokeKind::Outside);}
            }
        }
    }
}
impl eframe::App for App {
    fn update(&mut self,ctx:&egui::Context,_:&mut eframe::Frame) {
        let now=ctx.input(|i|i.time);
        while let Ok(s)=self.rx.try_recv() {match s {
            update::Status::Ready=>self.loading=false,
            update::Status::Download(f,n,t)=>{self.phase=format!("Baixando {f}");self.progress=t.map(|v|n as f32/v as f32).unwrap_or(0.);},
            update::Status::Installing=>{self.phase="Instalando atualização…".into();self.progress=1.;},
            update::Status::Error(e)=>{self.phase=format!("Atualização indisponível: {e}");self.loading=false;}
        }}
        let mut style=(*ctx.style()).clone(); style.visuals=egui::Visuals::dark();
        style.visuals.panel_fill=BG; style.visuals.window_fill=CARD; ctx.set_style(style);
        if self.loading {
            egui::CentralPanel::default().show(ctx,|ui|{ui.centered_and_justified(|ui|{
                ui.vertical_centered(|ui|{ui.heading("Motion Labs");ui.add(egui::ProgressBar::new(self.progress).animate(true));ui.label(&self.phase);});
            });}); ctx.request_repaint();return
        }
        self.presence(now);
        egui::TopBottomPanel::top("header").show(ctx,|ui|{ui.horizontal(|ui|{
            ui.heading("Motion Labs");ui.separator();
            for (i,l) in ["ENG","PT-BR","ES"].iter().enumerate(){ui.selectable_value(&mut self.lang,i,*l);}
        });});
        egui::SidePanel::left("sidebar").resizable(true).default_width(220.).show(ctx,|ui|{
            ui.text_edit_singleline(&mut self.search);
            if ui.selectable_label(self.selected.is_none(),self.tr("All effects","Todos os efeitos","Todos los efectos")).clicked(){self.selected=None;}
            egui::ScrollArea::vertical().show(ui,|ui|{for i in 0..self.effects.len(){
                if self.entry(i).title.to_lowercase().contains(&self.search.to_lowercase()) &&
                ui.selectable_label(self.selected==Some(i),&self.entry(i).title).clicked(){self.selected=Some(i);self.value=0.;self.velocity=0.;self.active=false;self.clicks=0;}
            }});
        });
        egui::CentralPanel::default().show(ctx,|ui|{
            if let Some(i)=self.selected {
                let e=self.entry(i).clone();ui.heading(e.title);ui.label(e.desc);self.demo(ui,i);
                if ui.button(self.tr("Copy prompt","Copiar prompt","Copiar prompt")).clicked(){
                    if let Ok(mut cb)=arboard::Clipboard::new(){let _=cb.set_text(e.brief);}
                }
            } else {
                ui.heading(self.tr("Explore effects","Explore os efeitos","Explora los efectos"));
                egui::ScrollArea::vertical().show(ui,|ui|{for i in 0..self.effects.len(){
                    if self.entry(i).title.to_lowercase().contains(&self.search.to_lowercase()) {
                    let e=self.entry(i).clone(); egui::Frame::group(ui.style()).show(ui,|ui|{
                            ui.heading(&e.title);ui.label(&e.desc);
                            if ui.button(self.tr("Open","Abrir","Abrir")).clicked(){self.selected=Some(i);self.active=false;self.clicks=0;}
                        });ui.add_space(8.);
                    }
                }});
            }
        });
        self.last_frame=now;ctx.request_repaint();
    }
}
fn main()->eframe::Result {
    let options=eframe::NativeOptions{viewport:egui::ViewportBuilder::default().with_title("Motion Labs").with_inner_size([1180.,820.]),..Default::default()};
    eframe::run_native("Motion Labs",options,Box::new(|_|Ok(Box::new(App::new()))))
}
