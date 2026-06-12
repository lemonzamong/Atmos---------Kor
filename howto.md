1) 정적 서버 띄우기 (한 터미널 계속 실행)
cd "/home/hyeokjun/Workspace/projects/ppt-design/Atmos 일반 발표자료 Kor"
python3 -m http.server 8000

2) 다른 터미널에서 PDF 생성
cd "/home/hyeokjun/Workspace/projects/ppt-design/Atmos 일반 발표자료 Kor"
/home/hyeokjun/miniconda3/envs/ppt/bin/python make_pdf.py
