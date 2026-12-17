<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Zytron&quot;}]"></div>

# Zytron

- **generic name:** Zytron
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11768](https://go.drugbank.com/drugs/DB11768) · **PubChem:** [CID 9299](https://pubchem.ncbi.nlm.nih.gov/compound/9299)
- **molar mass:** 314.16 g/mol (C10H14Cl2NO2PS) — DrugBank

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 11:06 | 16:10 | 0/0/0 | 0/0/0 | 0/0/0 | 959,846/20,611 | einfracz / qwen4.0-35b | 32 | 32/0 | 32/0 | 0 |

## Coverage

- **PubMed hits:** 78 matched, 105 returned
- **screened:** 32  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Haas_2022.pdf` | Haas DW et al., Pharmacogenetics of interaction between…, Pharmacogenetics and genomi… (2022) | pgx | 8 | [10.1097/FPC.0000000000000448](https://doi.org/10.1097/FPC.0000000000000448) | [34369424](https://www.ncbi.nlm.nih.gov/pubmed/34369424) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |
| `Todd_2024.pdf` | Todd CS et al., Drug-drug interactions between antiretr…, Contraception (2024) | pgx | 8 | [10.1016/j.contraception.2024.110490](https://doi.org/10.1016/j.contraception.2024.110490) | [38762199](https://www.ncbi.nlm.nih.gov/pubmed/38762199) | metadata signals extractable PGX data (CYP2B6, PK/PD-context) |

<sub>queue written 2026-12-17 11:06 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adler_2026 | irrelevant | 0 | 0 | This paper studies phage-antibiotic interactions against E. coli and K. pneumoniae; zytron (allopurinol) is not mentioned or studied, and no pharmacokinetic parameters are reported. |
| popPK | Anwar_1994 | irrelevant | 0 | 0 | This paper studies lipid metabolism effects of levonorgestrel implants and DMPA injections; zytron (sustained-release verapamil) is not mentioned and no pharmacokinetic parameters are reported. |
| popPK | Bari_1977 | irrelevant | 0 | 0 | This paper studies steroid contraceptives (DMPA, NE) on ovarian/uterine histology in rats; zytron is not studied and no pharmacokinetic parameters are reported. |
| popPK | Barra_2018 | irrelevant | 0 | 0 | This is a review of progestins for endometriosis; zytron (macrolide antibiotic) is not mentioned at all. |
| popPK | Beacroft_2019 | irrelevant | 0 | 0 | This paper is about HIV epidemic modeling in relation to DMPA contraceptive use in South Africa; it has nothing to do with zytron (allopurinol) or pharmacokinetics. |
| popPK | Beijer_2025 | irrelevant | 0 | 0 | The study concerns meropenem and piperacillin-tazobactam in ICU patients; zytron is not mentioned or studied anywhere in this paper. |
| popPK | Bick_2022 | irrelevant | 0 | 0 | The paper is about medroxyprogesterone acetate (MPA), not zytron; zytron is not mentioned at all. |
| popPK | Boer-Pérez_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetics of piperacillin (not zytron) in neonates; zytron is not the subject drug. |
| popPK | Bonny_2014 | irrelevant | 0 | 0 | The study is about depot medroxyprogesterone acetate (DMPA), not zytron (sustained-release carbamazepine); zytron is not mentioned or studied here. |
| popPK | Chen_2016 | irrelevant | 0 | 0 | This is a review about charge-reversal nanoparticles for anticancer drug delivery with no mention of zytron and no pharmacokinetic parameters. |
| popPK | Clokie_2026 | irrelevant | 0 | 0 | This paper studies phage-antibiotic interactions against E. coli and K. pneumoniae; zytron (allopurinol) is not mentioned or studied, and no pharmacokinetic parameters are reported. |
| popPK | Cohn_2007 | irrelevant | 0 | 0 | This study concerns depo-medroxyprogesterone acetate and antiretrovirals; zytron (allopurinol) is not mentioned or studied. |
| popPK | Coleman_2023 | irrelevant | 0 | 0 | The study concerns DMPA and tenofovir/emtricitabine pharmacokinetics; zytron (allopurinol/oxypurinol) is not mentioned or studied at all. |
| popPK | Costa_1992 | irrelevant | 0 | 0 | This paper studies milk composition in lactating mothers using contraceptives; zytron is not mentioned or studied at all. |
| popPK | Di_2026 | irrelevant | 0 | 0 | This is a medicinal chemistry paper on novel menthol-cinnamate antimicrobial derivatives; zytron (allopurinol) is not studied and no pharmacokinetic parameters are reported. |
| popPK | Dorofaeff_2026 | irrelevant | 0 | 0 | This paper studies piperacillin-tazobactam pharmacokinetics in critically ill pediatric patients; zytron is not mentioned or studied anywhere in the evidence. |
| popPK | Dubey_2026 | irrelevant | 0 | 0 | This paper studies amoxicillin-clavulanic acid (AMX-CLV) against E. coli resistance using a hollow-fibre infection model; zytron (sustained-release theophylline) is not mentioned or studied anywhere in the paper. |
| popPK | Fotherby_1986 | irrelevant | 0 | 0 | no_text gate: only 68 chars of text extracted (&lt; 400) |
| popPK | Fraser_1982 | irrelevant | 0 | 0 | Paper is about injectable hormonal contraceptives (DMPA, NET-OEN); zytron is not mentioned or studied at all. |
| popPK | Garza-Flores_1987 | irrelevant | 0 | 0 | The study concerns DMPA/HRP112/DepoProvera contraceptives, not zytron (zidovudine); no zytron PK data present. |
| popPK | Garza-Flores_1991 | irrelevant | 0 | 0 | This paper is about long-acting hormonal contraceptives (DMPA, NET-EN, levonorgestrel) and has nothing to do with zytron (zafirlukast). |
| popPK | Garza-Flores_1994 | irrelevant | 0 | 0 | Paper concerns injectable contraceptives (DMPA, NET-EN); zytron is not mentioned or studied. |
| popPK | Gbolade_1998 | irrelevant | 0 | 0 | This paper studies bone density in DMPA users; zytron is not mentioned and no pharmacokinetic parameters are reported. |
| popPK | Ghonia_2026 | irrelevant | 0 | 0 | This is a medicinal chemistry paper on novel piperidine-embedded isoxazol-triazole conjugates tested against MCF-7 breast cancer cells; zytron is not mentioned or studied at all. |
| popPK | Gijsen_2021 | irrelevant | 0 | 0 | This paper studies meropenem pharmacokinetics in ECMO and non-ECMO patients; zytron is not mentioned or studied anywhere in the paper. |
| popPK | Giry_2026 | irrelevant | 0 | 0 | This is an in vitro hollow-fiber infection model study of piperacillin-tazobactam (TZP) against ESBL-producing E. coli; zytron is not studied at all. |
| popPK | Guirgis_1980 | irrelevant | 0 | 0 | This paper studies phospholipid changes from progestational contraceptives (DMPA, NET-OEN) and has nothing to do with zytron or any pharmacokinetic parameters. |
| popPK | Haas_2022 | irrelevant | 0 | 0 | The study concerns depot medroxyprogesterone acetate (MPA), not zytron; zytron is not mentioned anywhere in the paper. |
| PGx | Haas_2022 | not_relevant | 0 | 0 | The drug studied is depot medroxyprogesterone acetate (DMPA/Depo-Provera), not zytron; no pharmacogenomic effect on zytron PK/PD is reported. |
| popPK | Hall_1987 | irrelevant | 0 | 0 | no_text gate: only 38 chars of text extracted (&lt; 400) |
| popPK | Handelsman_1996 | irrelevant | 0 | 0 | This paper studies testosterone pellets and DMPA for male contraception; zytron is not mentioned or studied in any capacity. |
| popPK | Holt_2026 | irrelevant | 0 | 0 | This paper is about contraceptive agency and self-injectable contraception in Uganda; it has nothing to do with zytron (sustained-release nifedipine) or any pharmacokinetic parameters. |
| popPK | Kaunitz_1994 | irrelevant | 0 | 0 | The paper is about depot medroxyprogesterone acetate (DMPA), not zytron; zytron is not mentioned at all. |
| popPK | Komane_2022 | irrelevant | 0 | 0 | This paper studies glucocorticoid receptor activity of progestins; zytron is not mentioned and no pharmacokinetic parameters are reported. |
| popPK | Krishnan_2025 | irrelevant | 0 | 0 | This paper is about de novo antibiotic design using deep learning and has nothing to do with zytron (azithromycin) or its pharmacokinetics. |
| popPK | Kumta_2025 | irrelevant | 0 | 0 | The study reports population PK of piperacillin-tazobactam, not zytron (azithromycin); no zytron parameters are present. |
| popPK | Lan_1984 | irrelevant | 0 | 0 | The paper studies depo-medroxyprogesterone acetate (DMPA), not zytron; zytron is not mentioned at all. |
| popPK | Lange_2017 | irrelevant | 0 | 0 | This study is about depot medroxyprogesterone acetate (DMPA) and bone mineral density, not zytron (sustained-release erythromycin); no PK parameters for zytron are reported. |
| popPK | Laporte-Amargos_2026 | irrelevant | 0 | 0 | This paper studies piperacillin pharmacokinetics, not zytron (macrolide); zytron is not mentioned anywhere in the evidence. |
| popPK | Lee_1987 | irrelevant | 0 | 0 | This paper is a case-control study of breast cancer and hormonal contraception (DMPA/OCs) in Costa Rica; it has nothing to do with zytron (sustained-release theophylline) or pharmacokinetics. |
| popPK | Maritz_2018 | irrelevant | 0 | 0 | This paper studies progestins (MPA, NET) and HIV-1 replication in vitro; zytron (azithromycin) is not mentioned or studied at all. |
| popPK | Matcha_2025 | irrelevant | 0 | 0 | This paper reports population PK of amikacin in neonates, not zytron (macrolide antibiotic); no zytron data present. |
| popPK | McGoldrick_1981 | irrelevant | 0 | 0 | no_text gate: only 27 chars of text extracted (&lt; 400) |
| popPK | McKeown_2024 | irrelevant | 0 | 0 | This is a medicinal chemistry paper on novel ethanoanthracene compounds for chronic lymphocytic leukemia; zytron (azathioprine/6-mercaptopurine) is not studied and no pharmacokinetic parameters are reported. |
| popPK | Mishell_1972 | irrelevant | 0 | 0 | no_text gate: only 82 chars of text extracted (&lt; 400) |
| popPK | Mishell_1996 | irrelevant | 0 | 0 | The paper concerns depot medroxyprogesterone acetate (DMPA), not zytron; zytron is not mentioned at all. |
| popPK | Mngqibisa_2020 | irrelevant | 0 | 0 | The study investigates depot medroxyprogesterone acetate (DMPA/MPA), not zytron; zytron is not mentioned anywhere in the paper. |
| popPK | Mojica_2025 | irrelevant | 0 | 0 | This paper studies tebipenem pivoxil and an experimental MBL inhibitor (CS319) on gut microbiota in mice; zytron (allopurinol) is not mentioned or studied, and the only PK-like values are plasma half-lives of CS319 compounds, not zytron. |
| popPK | Nanda_2008 | irrelevant | 0 | 0 | The paper studies DMPA (depot medroxyprogesterone acetate) pharmacokinetics, not zytron (sustained-release morphine); zytron is not mentioned at all. |
| popPK | Nelson_2022 | irrelevant | 0 | 0 | This paper studies progestin (DMPA) effects on fallopian tube carcinogenesis in a mouse model; zytron is not mentioned or studied at all. |
| popPK | Nim_2023 | irrelevant | 0 | 0 | This paper is about PLA recycling and polyurethane nanoparticle synthesis for lavender essential oil encapsulation; zytron is not mentioned or studied at all. |
| popPK | OJeanson_2025 | irrelevant | 0 | 0 | The paper concerns β-lactam antibiotics and β-lactamase inhibitors (avibactam, tazobactam, relebactam, vaborbactam); zytron (metronidazole) is never mentioned or studied. |
| popPK | Paiva_1998 | irrelevant | 0 | 0 | This paper is about bone density with medroxyprogesterone acetate (DMPA), not zytron (sustained-release erythromycin); no pharmacokinetic data for zytron are present. |
| popPK | Prilepskaia_1995 | irrelevant | 0 | 0 | no_text gate: only 68 chars of text extracted (&lt; 400) |
| popPK | Quispe_2019 | irrelevant | 0 | 0 | This paper studies depot-medroxyprogesterone acetate (DMPA) and HSV-2 susceptibility in mice; zytron is not mentioned or studied at all. |
| popPK | Quispe_2021 | irrelevant | 0 | 0 | The paper studies genital epithelial integrity in menopause models; zytron is not mentioned and no pharmacokinetic parameters are reported. |
| popPK | Reynolds_2026 | irrelevant | 0 | 0 | This is a systematic review and meta-analysis of depot medroxyprogesterone acetate (dMPA) and cerebral meningioma risk; it has nothing to do with zytron (allopurinol) and contains no pharmacokinetic parameters. |
| popPK | Richardson_2007 | irrelevant | 0 | 0 | This paper is about hormonal contraception and HIV-1 disease progression; zytron (sustained-release erythromycin) is not studied and no pharmacokinetic parameters are reported. |
| popPK | Rolsma_2025 | irrelevant | 0 | 0 | The study covers cefepime, meropenem, and piperacillin-tazobactam in cystic fibrosis patients; zytron (azithromycin) is not studied or mentioned anywhere in the paper. |
| popPK | Roshan_2024 | irrelevant | 0 | 0 | This paper studies vancomycin pharmacokinetics in pediatric ICU patients, not zytron (allopurinol); no zytron data are present. |
| popPK | Roubaud-Baudron_2025 | irrelevant | 0 | 0 | This paper studies ceftriaxone pharmacokinetics, not zytron (azithromycin); no zytron data present. |
| popPK | Sachdeva_2023 | irrelevant | 0 | 0 | The study concerns levonorgestrel and medroxyprogesterone acetate (hormonal contraceptives), not zytron; no PK parameters for zytron are reported. |
| popPK | Sang_1994 | irrelevant | 0 | 0 | The paper concerns injectable contraceptives (Cyclofem, Mesigyna, Deladroxate) and has nothing to do with zytron (allopurinol/zytron); no PK parameters for zytron are present. |
| popPK | Segall-Gutierrez_2010 | irrelevant | 0 | 0 | The study concerns depo-medroxyprogesterone acetate (DMPA-SC), not zytron; zytron is not mentioned at all. |
| popPK | Shankar_2025 | irrelevant | 0 | 0 | This is a computational drug discovery study targeting Mycobacterium tuberculosis IrtAB transporter; zytron is not studied and no pharmacokinetic parameters are reported. |
| popPK | Sherman_2026 | irrelevant | 0 | 0 | The study concerns depot medroxyprogesterone acetate (DMPA-SC), not zytron; zytron is not mentioned anywhere in the paper. |
| popPK | Simeoli_2022 | irrelevant | 0 | 0 | This is a narrative review of neonatal antibiotic pharmacokinetics (meropenem, gentamicin, vancomycin, etc.); zytron (azithromycin) is not the subject drug and no quantitative PK parameters for it are reported. |
| popPK | Solórzano_2025 | irrelevant | 0 | 0 | This is an antibiotic stewardship/AWaRe classification study in ICUs; zytron (azithromycin) is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Sridharan_2016 | irrelevant | 0 | 0 | This is a pharmacogenomic/pharmacodynamic study of clopidogrel (platelet aggregation and genetic polymorphisms), not a pharmacokinetic study of zytron; no PK parameters are reported. |
| PGx | Sridharan_2016 | not_relevant | 0 | 0 | The drug studied is clopidogrel, not zytron; no pharmacogenomic data on zytron is reported. |
| popPK | Srinivasan_2017 | irrelevant | 0 | 0 | The study concerns tenofovir and DMPA, not zytron; zytron is not mentioned anywhere in the paper. |
| popPK | Sulaimon_2026 | irrelevant | 0 | 0 | This is a molecular docking/MD simulation study targeting botulinum neurotoxin light chain; zytron (metronidazole) is not studied and no pharmacokinetic parameters are reported. |
| popPK | Tan_2025 | irrelevant | 0 | 0 | The study reports population PK of piperacillin (from piperacillin/tazobactam), not zytron (cefazolin); no zytron data present. |
| popPK | Tang_1999 | irrelevant | 0 | 0 | This paper is about depot-medroxyprogesterone acetate (DMPA) and bone mineral density, not zytron (sustained-release theophylline); no pharmacokinetic data for zytron are present. |
| popPK | Tarleton_2020 | irrelevant | 0 | 0 | The study concerns tenofovir disoproxil fumarate/emtricitabine (PrEP) and DMPA, not zytron (allopurinol extended-release); no PK parameters for zytron are reported. |
| popPK | Taylor_2022 | irrelevant | 0 | 0 | This paper studies medroxyprogesterone acetate (MPA/Depo-Provera), not zytron; no zytron pharmacokinetic data are present. |
| popPK | Thurman_2019 | irrelevant | 0 | 0 | The study concerns tenofovir (vaginal gel), not zytron; zytron is not mentioned anywhere in the paper. |
| PGx | Todd_2024 | not_relevant | 0 | 0 | Zytron is not mentioned; the paper covers drug-drug interactions between antiretrovirals and hormonal contraception, which is unrelated to pharmacogenomic effects on zytron PK/PD. |
| popPK | Toh_2004 | irrelevant | 0 | 0 | The drug studied is medroxyprogesterone acetate (DMPA), not zytron; no zytron pharmacokinetic data are present. |
| popPK | Toppozada_1982 | irrelevant | 0 | 0 | no_text gate: only 25 chars of text extracted (&lt; 400) |
| popPK | Virutamasen_1996 | irrelevant | 0 | 0 | This paper studies medroxyprogesterone acetate (DMPA), not zytron; no PK parameters for zytron are reported. |
| popPK | Wade_2024 | irrelevant | 0 | 0 | The study concerns antibiotics (cefepime, piperacillin-tazobactam, tobramycin) in neonates; zytron is not mentioned or studied at all. |
| popPK | Wernick_2024 | irrelevant | 0 | 0 | This paper studies BMI changes with the etonogestrel contraceptive implant, not zytron (sustained-release metoprolol), and contains no pharmacokinetic parameters. |
| popPK | Williamson_2026 | irrelevant | 0 | 0 | The study reports population PK parameters for tazobactam, not zytron; zytron is not mentioned anywhere in the paper. |
| popPK | Xiang_2007 | irrelevant | 0 | 0 | This paper is about contraception methods and lipids/blood pressure in women with prior gestational diabetes; zytron is not studied at all. |
| PGx | Yang_2025 | not_relevant | 0 | 0 | The paper studies DRAM1-mediated autophagy in aging/senescence and does not mention zytron or any pharmacogenomic effect on a PK/PD parameter of zytron. |
| popPK | Young_2025 | irrelevant | 0 | 0 | This paper studies immunologic changes in the female genital tract following hormonal contraceptive use; zytron (sustained-release metformin) is not mentioned or studied anywhere in the paper. |
| popPK | Zahradnik_1995 | irrelevant | 0 | 0 | no_text gate: only 17 chars of text extracted (&lt; 400) |
| popPK | Zurawska_2026 | irrelevant | 0 | 0 | This paper reports population PK of piperacillin (not zytron); zytron is not mentioned anywhere in the study. |
| popPK | de_2026 | irrelevant | 0 | 0 | The study is about piperacillin (from piperacillin-tazobactam), not zytron (azithromycin); zytron is not mentioned anywhere in the paper. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bzytron%5D&amp;body=Drug%3A%20zytron%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_zytron%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
