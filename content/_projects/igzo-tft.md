---
title: IGZO TFT 설계·시뮬레이션·공정
status: done
year: 2026
tags: [Semiconductor, IGZO TFT, KLayout, TCAD]
summary: 1 µm급 IGZO TFT의 W/L과 게이트 오정렬 변화에 따른 공정 허용오차와 전기적 특성을 분석했습니다. 레이아웃부터 공정 레시피, DEVSIM/TCAD 시뮬레이션까지 직접 수행한 EoN 22기 프로젝트입니다.
image: /content/images/projects/igzo-tft/cover.png
repo: Kyonggi-EoN/hw_2026
site: "https://kyonggi-eon.github.io/hw_2026/"
featured: true
order: 2
image_alt: IGZO TFT 마스크 전체 레이아웃
---
25 × 25 mm 마스크에 TFT 128셀, 인버터 90셀, 게이트 오정렬 TFT 160셀, 1 µm급 소자 252셀을 배치하고
공정 레시피 설계와 DEVSIM/TCAD 시뮬레이션까지 진행했습니다.

팀원이 담당 블록을 각자 `.oas`/`.gds` 파일로 작업하면, 통합 담당자가 `master.oas`에서 블록을 배치·배선해 최종 tapeout 파일을 관리합니다.

![KLayout에서 정렬 마크 레이아웃을 작업하는 화면](/content/images/projects/igzo-tft/klayout-marks.png)

8월에는 경기대학교 6강의동 지하 연구실에서 [공정 실습](/news/2026/process-practice/)을 했습니다.

자세한 설계·시뮬레이션 결과는 [프로젝트 사이트](https://kyonggi-eon.github.io/hw_2026/)에 정리되어 있습니다.
설계·공정·측정 보고서와 시행착오 보고서는 [블로그 글](/blog/2026/igzo-tft-reports/)에서 볼 수 있습니다.
