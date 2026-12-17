<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Nerinetide&quot;}]"></div>

# Nerinetide

- **generic name:** Nerinetide
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12595](https://go.drugbank.com/drugs/DB12595) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Rodríguez-Báez_2026_reference](drugs/drug_nerinetide/Nerinetide_RodrguezBez2026_reference.md) | — | 1-compartment (no model) | 0 | Rodríguez-Báez AS et al., Application of Pharmacometric Modelling…, Clinical pharmacokinetics (2026) | [10.1007/s40262-026-01670-0](https://doi.org/10.1007/s40262-026-01670-0) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 21:34 | 35:50 | 0/1/0 | 0/0/0 | 0/0/0 | 1,415,710/149,565 | einfracz / qwen3.8-27b | 35 | 11/24 | 35/0 | 0 |

## Coverage

- **PubMed hits:** 2443 matched, 116 returned
- **screened:** 35  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_13 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ahearn_1989.pdf` | Ahearn GA et al., Kinetic analysis of electrogenic 2 Na+-…, The American journal of phy… (1989) | pd | 5 | [10.1152/ajpregu.1989.257.3.R484](https://doi.org/10.1152/ajpregu.1989.257.3.R484) | [2551193](https://www.ncbi.nlm.nih.gov/pubmed/2551193) | metadata signals extractable PD data (sigmoid) |
| `Ahearn_1990.pdf` | Ahearn GA et al., Sodium and calcium share the electrogen…, The American journal of phy… (1990) | pd | 5 | [10.1152/ajprenal.1990.259.5.F758](https://doi.org/10.1152/ajprenal.1990.259.5.F758) | [2173419](https://www.ncbi.nlm.nih.gov/pubmed/2173419) | metadata signals extractable PD data (sigmoid) |
| `Bielfeld-Ackermann_1998.pdf` | Bielfeld-Ackermann A et al., Maitotoxin (MTX) activates a nonselecti…, Pflugers Archiv : European… (1998) | pd | 5 | [10.1007/PL00008085](https://doi.org/10.1007/PL00008085) | [9644213](https://www.ncbi.nlm.nih.gov/pubmed/9644213) | metadata signals extractable PD data (EC50) |
| `Fieber_1991.pdf` | Fieber LA et al., Adenosine triphosphate-evoked currents…, The Journal of physiology (1991) | pd | 5 | [10.1113/jphysiol.1991.sp018467](https://doi.org/10.1113/jphysiol.1991.sp018467) | [1708820](https://www.ncbi.nlm.nih.gov/pubmed/1708820) | metadata signals extractable PD data (IC50) |
| `Stathopoulou_2019.pdf` | Stathopoulou K et al., Divergent off-target effects of RSK N-t…, Cellular signalling (2019) | pd | 5 | [10.1016/j.cellsig.2019.109362](https://doi.org/10.1016/j.cellsig.2019.109362) | [31344438](https://www.ncbi.nlm.nih.gov/pubmed/31344438) | metadata signals extractable PD data (EC50) |
| `Wiener_1989.pdf` | Wiener H et al., Rabbit distal colon epithelium: II. Cha…, The Journal of membrane bio… (1989) | pd | 5 | [10.1007/BF01869471](https://doi.org/10.1007/BF01869471) | [2810347](https://www.ncbi.nlm.nih.gov/pubmed/2810347) | metadata signals extractable PD data (sigmoid) |
| `Abboud_2008.pdf` | Abboud IA, Concentration effect of trace metals in…, Environmental geochemistry… (2008) | pd | 4 | [10.1007/s10653-007-9103-3](https://doi.org/10.1007/s10653-007-9103-3) | [17476575](https://www.ncbi.nlm.nih.gov/pubmed/17476575) | metadata signals extractable PD data (Concentrationeffect) |
| `Almazov_1988.pdf` | Almazov VA et al., [The sites of high affinity binding of…, Biokhimiia (Moscow, Russia) (1988) | pd | 4 |  | [2901864](https://www.ncbi.nlm.nih.gov/pubmed/2901864) | metadata signals extractable PD data (IC50) |
| `Friedel_1991.pdf` | Friedel U et al., The sodium-calcium exchanger of bovine…, Biochimica et biophysica ac… (1991) | pd | 4 | [10.1016/0005-2736(91)90290-o](https://doi.org/10.1016/0005-2736(91)90290-o) | [1998696](https://www.ncbi.nlm.nih.gov/pubmed/1998696) | metadata signals extractable PD data (EC50) |
| `Lyu_1992.pdf` | Lyu RM et al., Ca2+ influx via Na(+)-Ca2+ exchange in…, The American journal of phy… (1992) | pd | 4 | [10.1152/ajpcell.1992.263.3.C628](https://doi.org/10.1152/ajpcell.1992.263.3.C628) | [1415512](https://www.ncbi.nlm.nih.gov/pubmed/1415512) | metadata signals extractable PD data (sigmoid) |
| `Maragos_1991.pdf` | Maragos CM et al., Complexes of .NO with nucleophiles as a…, Journal of medicinal chemis… (1991) | pd | 4 | [10.1021/jm00115a013](https://doi.org/10.1021/jm00115a013) | [1956043](https://www.ncbi.nlm.nih.gov/pubmed/1956043) | metadata signals extractable PD data (EC50) |
| `Sharanappa_2016.pdf` | Sharanappa T et al., Evaluation of genotypic wheat bran vari…, Journal of food science and… (2016) | pd | 4 | [10.1007/s13197-016-2430-6](https://doi.org/10.1007/s13197-016-2430-6) | [28115772](https://www.ncbi.nlm.nih.gov/pubmed/28115772) | metadata signals extractable PD data (IC50) |
| `Xu_1994.pdf` | Xu W et al., Sodium transport through the amiloride-…, The Journal of membrane bio… (1994) | pd | 4 | [10.1007/BF00235137](https://doi.org/10.1007/BF00235137) | [7807526](https://www.ncbi.nlm.nih.gov/pubmed/7807526) | metadata signals extractable PD data (sigmoid) |

<sub>queue written 2026-12-14 21:31 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abboud_2008 | irrelevant | 0 | 0 | The paper analyzes trace metal concentrations in urinary calculi and does not involve the drug nerinetide or any pharmacokinetic modeling. |
| popPK | Ahearn_1989 | irrelevant | 0 | 0 | The paper studies ion transport in crustaceans and does not involve the drug nerinetide. |
| popPK | Ahearn_1990 | irrelevant | 0 | 0 | The paper describes ion transport mechanisms in crustacean antennal glands and does not involve the drug nerinetide or any pharmacokinetic parameters. |
| popPK | Almazov_1988 | irrelevant | 0 | 0 | The paper studies glutamate binding in human platelets and does not involve nerinetide or its pharmacokinetics. |
| popPK | Alvarez_2006 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of epigallocatechin-3-gallate (EGCG) in rat aorta and does not involve nerinetide or any pharmacokinetic parameters. |
| PGx | Arakaki_2026 | not_relevant | 0 | 0 | The paper is a review of tenecteplase and other stroke therapies; it mentions nerinetide only as an emerging agent without reporting any pharmacogenomic effects on its PK or PD parameters. |
| popPK | Balzulat_2024 | irrelevant | 0 | 0 | The paper studies Slack potassium channel activators (loxapine derivatives) for itch, not the drug nerinetide. |
| popPK | Barry_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for vancomycin, not nerinetide. |
| popPK | Barzel_2026 | irrelevant | 0 | 0 | The paper is a review of population PK models for therapeutic enzymes in lysosomal storage diseases (e.g., imiglucerase, avalglucosidase alfa) and does not mention or report data for nerinetide. |
| popPK | Bell_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for pirtobrutinib, not nerinetide. |
| popPK | Biber_1983 | irrelevant | 0 | 0 | The paper studies phosphate transport in LLC-PK1 cells and does not involve nerinetide or its pharmacokinetics. |
| popPK | Bielfeld-Ackermann_1998 | irrelevant | 0 | 0 | The paper investigates the electrophysiological effects of maitotoxin on Xenopus oocytes and does not involve nerinetide or pharmacokinetic parameters. |
| popPK | Blank_1989 | irrelevant | 0 | 0 | The paper studies renal Na+-glucose cotransporters in rats and does not involve the drug nerinetide. |
| popPK | Briki_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for 5-fluorouracil, not nerinetide. |
| popPK | Chai_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for metoprolol, not nerinetide. |
| popPK | Chuliá_1994 | irrelevant | 0 | 0 | The paper investigates the cardiovascular mechanism of laudanosine, not the pharmacokinetics of nerinetide. |
| popPK | Cook_1990 | irrelevant | 0 | 0 | The paper describes ion channel biophysics in mouse cells and does not involve nerinetide or pharmacokinetics. |
| popPK | Criddle_1996 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of niflumic acid on rat aorta contractions and does not involve nerinetide or any pharmacokinetic parameters. |
| popPK | Darwish_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for remlifanserin, not nerinetide. |
| popPK | Dong_2001 | irrelevant | 0 | 0 | The paper describes electrophysiological properties of a Na+/Ca2+ exchanger (NCKX2) and does not involve the drug nerinetide or its pharmacokinetics. |
| popPK | Duarte_1992 | irrelevant | 0 | 0 | The paper investigates the pharmacodynamics of jatrophone in rat aorta and does not involve nerinetide or any pharmacokinetic parameters. |
| popPK | Díez-Sampedro_2001 | irrelevant | 0 | 0 | The paper describes the stoichiometry of a sodium-glucose cotransporter (SGLT3) in pig oocytes and does not involve the drug nerinetide or any pharmacokinetic parameters. |
| popPK | Edmondson_1985 | irrelevant | 0 | 0 | The paper studies taurocholate uptake in rat hepatocytes and does not involve nerinetide. |
| popPK | Espinosa_1999 | irrelevant | 0 | 0 | The paper studies electrophysiology of calcium channels in mouse spermatogenic cells and does not involve the drug nerinetide or its pharmacokinetics. |
| popPK | Fan_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for atomoxetine, not nerinetide. |
| popPK | Fieber_1991 | irrelevant | 0 | 0 | The paper describes electrophysiological properties of acetylcholine receptors in rat neurons and does not involve the drug nerinetide or any pharmacokinetic parameters. |
| popPK | Fieber_1991_2 | irrelevant | 0 | 0 | The paper describes electrophysiological properties of ATP-evoked currents in rat neurons and does not involve the drug nerinetide or any pharmacokinetic parameters. |
| popPK | Fresquet-Molina_2025 | irrelevant | 0 | 0 | The paper is a systematic review of vancomycin pharmacokinetics and does not contain data for nerinetide. |
| popPK | Friedel_1991 | irrelevant | 0 | 0 | The paper investigates the sodium-calcium exchanger in bovine rod photoreceptors and does not involve the drug nerinetide or any pharmacokinetic parameters. |
| popPK | Gao_2026 | irrelevant | 0 | 0 | The paper is a systematic review of population pharmacokinetic models for meropenem, not nerinetide. |
| popPK | Gemperli_2002 | irrelevant | 0 | 0 | The paper describes the biochemical properties of respiratory complex I from Klebsiella pneumoniae and does not involve the drug nerinetide or any pharmacokinetic analysis. |
| popPK | Goeyvaerts_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for mosnodenvir, not nerinetide. |
| popPK | Günzel_1996 | irrelevant | 0 | 0 | The paper studies ion transport in leech neurons and does not involve the drug nerinetide or any pharmacokinetic parameters. |
| PGx | Hassan_2011 | not_relevant | 0 | 0 | The paper discusses an organoselenium compound (Compound A) and its antioxidant properties, not nerinetide or any pharmacogenomic effects on its PK/PD. |
| PGx | Hou_2026 | not_relevant | 0 | 0 | The paper concerns a vaccine for Newcastle disease virus in poultry and does not mention nerinetide or human pharmacogenomics. |
| popPK | Kimura_1987 | irrelevant | 0 | 0 | The paper investigates sodium-calcium exchange currents in guinea-pig ventricular cells and does not involve the drug nerinetide or any pharmacokinetic parameters. |
| popPK | Kinsella_1986 | irrelevant | 0 | 0 | The paper studies Na+-H+ exchange in rat renal membranes and does not involve the drug nerinetide. |
| popPK | Klöckner_1993 | irrelevant | 0 | 0 | The paper studies glutamate transporter electrophysiology in oocytes and does not involve nerinetide or its pharmacokinetics. |
| PGx | Koene_1998 | not_relevant | 0 | 0 | The paper studies the association between Fc gammaRIIIA polymorphisms and SLE risk, not the pharmacokinetics or pharmacodynamics of nerinetide. |
| popPK | Kotanen_2012 | irrelevant | 0 | 0 | The paper describes the synthesis and stability of enzyme-based biosensors (glucose oxidase) and does not involve the drug nerinetide or any pharmacokinetic parameters. |
| popPK | Lee_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for gentamicin, not nerinetide. |
| popPK | Lee_2026 | irrelevant | 0 | 0 | The paper is a methodological study evaluating optimization algorithms using synthetic data for generic PK models, not a study of nerinetide. |
| popPK | Lin_2026 | irrelevant | 0 | 0 | The paper is a methodological simulation study for time-to-event analysis using a generic one-compartment PK model, not a study of the specific drug nerinetide. |
| popPK | Lyu_1992 | irrelevant | 0 | 0 | The paper describes calcium and sodium transport mechanisms in aortic myocytes and does not involve the drug nerinetide or its pharmacokinetics. |
| popPK | Macalalad_2023 | irrelevant | 0 | 0 | The paper is an in silico study on phytochemicals for diabetes and does not report pharmacokinetic parameters for nerinetide. |
| popPK | Mackenzie_1994 | irrelevant | 0 | 0 | The paper describes the characterization of a sodium-glucose cotransporter (SAAT1/pSGLT2) in Xenopus oocytes and contains no data regarding the pharmacokinetics of nerinetide. |
| popPK | Magnas_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for elexacaftor, tezacaftor, and ivacaftor, not nerinetide. |
| popPK | Maragos_1991 | irrelevant | 0 | 0 | The paper studies nitric oxide donor complexes and their vasorelaxant effects, not the pharmacokinetics of nerinetide. |
| popPK | Markantonatos_2017 | irrelevant | 0 | 0 | The study investigates glucose metabolism in dairy cows using monensin and does not involve the drug nerinetide. |
| popPK | Marques_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of propranolol and omeprazole, not nerinetide. |
| popPK | Masters_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for sasanlimab, not nerinetide. |
| popPK | Nakamura_1994 | irrelevant | 0 | 0 | The paper studies hypertension in rats and does not involve nerinetide or any pharmacokinetic parameters. |
| popPK | Nakase_1990 | irrelevant | 0 | 0 | The paper investigates the pharmacological effects of pollen-extract components on mouse smooth muscle and does not involve the drug nerinetide or any pharmacokinetic analysis. |
| popPK | Nguyen_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for linezolid, not nerinetide. |
| popPK | Orallo_2004 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of hesperetin and hesperidin, not the pharmacokinetics of nerinetide. |
| popPK | Pajor_1998 | irrelevant | 0 | 0 | The paper studies the Na+/dicarboxylate cotransporter NaDC-1 in Xenopus oocytes and does not involve the drug nerinetide. |
| popPK | Parrot_2026 | irrelevant | 0 | 0 | The paper is a review on nanoparticle pharmacokinetics and does not mention nerinetide or provide any PK parameters for it. |
| popPK | Pei_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for polymyxin B, not nerinetide. |
| popPK | Petermann_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for rifampicin, not nerinetide. |
| popPK | Pönicke_2001 | irrelevant | 0 | 0 | The paper studies noradrenaline signaling in rat cardiomyocytes and does not involve nerinetide or any pharmacokinetic parameters. |
| popPK | Qunies_2023 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro evaluation of SLACK channel inhibitors (VU0935685) and does not involve the drug nerinetide. |
| popPK | Rajoriya_2025 | irrelevant | 0 | 0 | The paper describes the synthesis of carbon nano dots for metal ion sensing and antioxidant assays, with no mention of nerinetide or pharmacokinetics. |
| popPK | Rodríguez-Báez_2026 | irrelevant | 0 | 0 | The paper is a scoping review of pharmacometric modeling in neonates and does not report specific pharmacokinetic parameters for nerinetide. |
| popPK | Ruetten_1996 | irrelevant | 0 | 0 | The paper investigates the pharmacodynamics of 1-amino-2-hydroxy-guanidine in rats and does not mention nerinetide or report any pharmacokinetic parameters for it. |
| popPK | Ruetten_1997 | irrelevant | 0 | 0 | The paper studies the effects of tyrphostins and genistein on endotoxin-induced shock in rats and does not involve nerinetide or its pharmacokinetics. |
| popPK | Sato_1979 | irrelevant | 0 | 0 | The paper describes a physiological model for estimating body fluid and electrolyte deficits in dogs and humans, and does not involve the drug nerinetide or its pharmacokinetics. |
| popPK | Sato_1996 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of L-arginine on neutrophil adherence in dogs and does not involve nerinetide or its pharmacokinetics. |
| popPK | Sharanappa_2016 | irrelevant | 0 | 0 | no_text gate: only 72 chars of text extracted (&lt; 400) |
| popPK | Sheng_2004 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study on ENaC channels in Xenopus oocytes and does not involve nerinetide or pharmacokinetic parameters. |
| popPK | Shetlar_1989 | irrelevant | 0 | 0 | The paper describes in-vitro membrane transport mechanisms in crab gills and does not involve the drug nerinetide or any pharmacokinetic parameters. |
| popPK | Simchowitz_1988 | irrelevant | 0 | 0 | The paper investigates Na+-Ca2+ exchange in human neutrophils and does not involve the drug nerinetide or any pharmacokinetic parameters. |
| popPK | Solé_2018 | irrelevant | 0 | 0 | The paper is an in vitro enzymatic study on bivalves (mussels, razor shells, cockles) measuring carboxylesterase activity, not a pharmacokinetic study of nerinetide. |
| popPK | Stathopoulou_2019 | irrelevant | 0 | 0 | The paper studies RSK kinase inhibitors in cardiac myocytes and does not involve nerinetide or its pharmacokinetics. |
| PGx | Steinau_2013 | not_relevant | 0 | 0 | The paper reports HPV prevalence in anal cancer and does not mention nerinetide or any pharmacogenomic effects on PK/PD parameters. |
| popPK | Strickholm_1981 | irrelevant | 0 | 0 | The paper studies ion permeability in crayfish giant axons and does not involve the drug nerinetide or pharmacokinetic parameters. |
| popPK | Suthahar_2026 | irrelevant | 0 | 0 | The paper is a systematic review of population pharmacokinetic models for 5-fluorouracil (5-FU), not nerinetide. |
| popPK | Tang_2026 | irrelevant | 0 | 0 | The paper is a population pharmacokinetic model library for isavuconazole, not nerinetide. |
| popPK | Taniguchi_1991 | irrelevant | 0 | 0 | The paper describes in vitro enzymatic kinetics of Na+,K+-ATPase in pig kidney and does not involve the drug nerinetide or its pharmacokinetics. |
| PGx | Taniuchi_2005 | not_relevant | 0 | 0 | The paper discusses gamma-globulin therapy for Kawasaki disease, not nerinetide. |
| popPK | Thakre_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for glecaprevir and pibrentasvir, not nerinetide. |
| popPK | Vasović_2026 | irrelevant | 0 | 0 | The paper is a review of oral peptide delivery strategies and does not contain any pharmacokinetic data or parameters for nerinetide. |
| PGx | Vedeler_2000 | not_relevant | 0 | 0 | The paper studies Fc-receptor polymorphisms in Guillain-Barré syndrome and does not mention nerinetide or its pharmacokinetics/pharmacodynamics. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is a systematic review of population pharmacokinetic models for voriconazole, not nerinetide. |
| popPK | Ward_2002 | irrelevant | 0 | 0 | The paper studies noradrenaline signaling in rat mesenteric arteries and does not involve nerinetide or any pharmacokinetic parameters. |
| popPK | Watanabe_2008 | irrelevant | 0 | 0 | The paper studies the electrophysiological effects of dronedarone on guinea pig myocytes and does not involve nerinetide or pharmacokinetic parameters. |
| popPK | Wiener_1989 | irrelevant | 0 | 0 | The paper studies bumetanide binding in rabbit colon epithelium and does not involve nerinetide. |
| popPK | Wu_1995 | irrelevant | 0 | 0 | The paper studies aminoguanidine in rat and mouse models of endotoxic shock and does not involve nerinetide or its pharmacokinetics. |
| popPK | Xu_1994 | irrelevant | 0 | 0 | The paper describes sodium transport mechanisms in hamster red cells and does not involve the drug nerinetide or any pharmacokinetic parameters. |
| popPK | Yan_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for escitalopram, not nerinetide. |
| popPK | Yao_2000 | irrelevant | 0 | 0 | The paper describes the transport properties of a renal cotransporter in oocytes and does not involve nerinetide or its pharmacokinetics. |
| popPK | Zelikovic_1989 | irrelevant | 0 | 0 | The paper studies taurine transport in rat renal vesicles and does not involve nerinetide or its pharmacokinetics. |
| popPK | Zhang_2008 | irrelevant | 0 | 0 | The paper studies the vasorelaxational effects of procyanidins in rabbits and does not involve nerinetide or its pharmacokinetics. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for imatinib, not nerinetide. |
| popPK | Zhenyan_2026 | irrelevant | 0 | 0 | The paper is a systematic review of rituximab pharmacokinetics and does not contain data for nerinetide. |
| popPK | de_2024 | irrelevant | 0 | 0 | The paper is a mechanistic electrophysiology study of potassium channels in mouse kidney tubules and does not involve the drug nerinetide or any pharmacokinetic analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnerinetide%5D&amp;body=Drug%3A%20nerinetide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nerinetide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-14 21:28 UTC</sub>
