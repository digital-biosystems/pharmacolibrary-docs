<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A14A&quot;,&quot;href&quot;:&quot;atc/A14A.md&quot;},{&quot;label&quot;:&quot;androstanolone&quot;}]"></div>

# androstanolone

- **generic name:** androstanolone
- **ATC codes:** `A14AA01`, `G03BB02`
- **DrugBank:** [DB02901](https://go.drugbank.com/drugs/DB02901) · **PubChem:** none
- **groups:** illicit, investigational

## About

Androstanolone is an androgenic and anabolic steroid medication used primarily to treat low testosterone levels in men, as well as breast development and small penis in males. The drug is used mostly in France and Belgium, and is a controlled substance in many countries where non-medical use is generally not permitted.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q31686490](https://www.wikidata.org/wiki/Q31686490), [Wikipedia](https://en.wikipedia.org/wiki/Androstanolone?oldid=1336619141) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states dht</sub> | [Matsumoto_2005_nlmixr2lib_tf_505](drugs/drug_androstanolone/Androstanolone_Matsumoto2005_nlmixr2lib_tf_505.md) | — | nonlinear / manual (no model) | 0 | Matsumoto (2005) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=androstanolone).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate | DrugBank actor |
| excretion | kidney | `ABCB1` substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate | DrugBank actor |
| — | adipose tissue | `CYP19A1` substrate | DrugBank actor |
| — | adrenal gland | `CYP17A1` substrate | DrugBank actor |
| — | ovary | `CYP19A1` substrate | DrugBank actor |
| — | prostate gland | `AR` target | DrugBank actor |
| — | testis | `CYP17A1` substrate, `CYP19A1` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: AKR1C3 (product), CYP11A1 (substrate), ESR1 (unknown), HSD17B1 (unknown), NR3C2 (unknown), SHBG (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-05 10:04 | 3:08 | 1/0/0 | 0/0/0 | 0/0/0 | 105,858/4,363 | ollama / qwen3.8:27b-mtp-q8_0 | 6 | 5/1 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 23 matched, 74 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbott_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and endocrine effects of 5 alpha-dihydrotestosterone (DHT), not androstanolone. |
| popPK | Alyamani_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of abiraterone and its metabolites, not androstanolone. |
| popPK | Arif_2017 | irrelevant | 0 | 0 | The paper is a review of dutasteride, not a pharmacokinetic study of androstanolone. |
| popPK | Basit_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and metabolism of testosterone, not androstanolone. |
| popPK | Behre_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone buciclate, not androstanolone. |
| popPK | Bird_1978 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone, not androstanolone. |
| popPK | Bissegger_2016 | irrelevant | 0 | 0 | The study is an in vitro/ex vivo mechanistic investigation of gene expression and DNA methylation in frogs, not a pharmacokinetic study of androstanolone. |
| popPK | Breckwoldt_1989 | irrelevant | 0 | 0 | The paper is a review of the pathogenesis of hirsutism and does not report quantitative pharmacokinetic parameters for androstanolone. |
| PD | Catuogno_2001 | not_relevant | 1 | 0 | The paper reports clinical outcomes (curvature regression) and receptor quantification but provides no concentration-effect data, PK/PD modeling, or numeric PD parameters (e.g., Emax, EC50). |
| popPK | Costa_2016 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of sex hormones on amyloid-beta-induced oxidative stress in a cell line and does not report pharmacokinetic parameters for androstanolone. |
| popPK | Dowsett_1989 | irrelevant | 0 | 0 | The study investigates 4-hydroxyandrostenedione (4-OHA), not androstanolone. |
| popPK | Du_2019 | irrelevant | 0 | 0 | The study investigates the mechanism of dihydrotestosterone (DHT) on amyloid-beta clearance in cells and rats, not the pharmacokinetics of androstanolone. |
| popPK | Efros_2016 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of testosterone, not androstanolone. |
| popPK | Feswick_2014 | irrelevant | 0 | 0 | The study investigates the effects of 5α-dihydrotestosterone (DHT) on mummichog testes, not the pharmacokinetics of androstanolone. |
| popPK | Fooladi_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone, not androstanolone. |
| popPK | Forbes_1986 | irrelevant | 0 | 0 | The study focuses on danazol's effects on sex hormone binding globulin and testosterone levels, not the pharmacokinetics of androstanolone. |
| popPK | Foresta_2011 | irrelevant | 0 | 0 | The study investigates the effect of androgens on osteocalcin release in adipose tissue and does not report pharmacokinetic parameters for androstanolone. |
| popPK | Gambineri_2009 | irrelevant | 0 | 0 | The study focuses on cortisol metabolism and adrenal androgen responses in PCOS, not the pharmacokinetics of androstanolone. |
| popPK | Giorgi_1972 | irrelevant | 0 | 0 | The study is an in-vitro perfusion experiment on prostate tissue using androstenedione, testosterone, and DHT, not a pharmacokinetic study of androstanolone. |
| popPK | Giorgi_1973 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of androgen uptake and metabolism in prostate tissue, not a pharmacokinetic study of androstanolone disposition. |
| popPK | Gupta_2022 | irrelevant | 0 | 0 | The paper discusses minoxidil, finasteride, and dutasteride, and does not report pharmacokinetic parameters for androstanolone. |
| popPK | Haase_2017 | irrelevant | 0 | 0 | The study investigates the effects of sex steroids on alveolar epithelial sodium transport in rat cells and does not report pharmacokinetic parameters for androstanolone. |
| popPK | Handelsman_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of human chorionic gonadotrophin (hCG), not androstanolone. |
| popPK | Hobo_2023 | irrelevant | 0 | 0 | The study focuses on finasteride, dutasteride, and DHT in hair, not androstanolone. |
| popPK | Ishimaru_1977 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone, dihydrotestosterone, and 3alpha-diol, not androstanolone. |
| popPK | Ishimaru_1978 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone and dihydrotestosterone, not androstanolone. |
| popPK | Itakura_1985 | irrelevant | 0 | 0 | The paper studies 5-hydroxytryptamine and cerebral blood flow in rats, not the pharmacokinetics of androstanolone. |
| popPK | Ito_1971 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dihydrotestosterone (DHT), testosterone, and androstenedione, not androstanolone. |
| popPK | Iwaki_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of finasteride and dutasteride, not androstanolone. |
| popPK | Iyer_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone, not androstanolone. |
| popPK | Jallinoja_2026 | irrelevant | 0 | 0 | The study focuses on the development and evaluation of a PET tracer ([18F]F-SARM3) for androgen receptor imaging, not the pharmacokinetics of androstanolone. |
| popPK | Jockenhövel_1996 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone implants, not androstanolone. |
| popPK | Keenan_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dihydrotestosterone heptanoate (DHT-hp), not androstanolone. |
| popPK | Kim_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone, not androstanolone. |
| popPK | Kinouchi_1974 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 3a-androstanediol (3a-diol), not androstanolone. |
| popPK | Korstanje_2011 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetics for lower urinary tract drugs (e.g., oxybutynin, tamsulosin) and does not mention androstanolone. |
| popPK | Kortylewicz_2015 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of the radiopharmaceutical RISAD-P, not androstanolone. |
| popPK | Leblanc_2003 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dehydroepiandrosterone (DHEA), not androstanolone. |
| popPK | Lee_1975 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone and its metabolites (5alpha-dihydrotestosterone, 5alpha-androstanediol), not androstanolone. |
| popPK | Longcope_1985 | irrelevant | 0 | 0 | The study focuses on the production and metabolism of dihydrotestosterone (DHT) and its precursors (testosterone and androstenedione), not androstanolone. |
| popPK | Longcope_1996 | irrelevant | 0 | 0 | The paper discusses the metabolism of DHEA and DHEAS, not androstanolone. |
| popPK | Mahoudeau_1971 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dihydrotestosterone (DHT), testosterone, and androstenedione, not androstanolone. |
| popPK | Mazer_2005 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone, not androstanolone. |
| popPK | Mazzei_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of leuprolide, not androstanolone. |
| popPK | McCune_2023 | irrelevant | 0 | 0 | The study focuses on busulfan pharmacokinetics and metabolomics, not androstanolone. |
| PD | McCune_2023 | not_relevant | 0 | 0 | The paper focuses on predicting busulfan clearance using metabolomics and does not report any pharmacodynamic or exposure-response relationship for androstanolone. |
| popPK | Miller_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone, not androstanolone. |
| popPK | Myren_1989 | irrelevant | 0 | 0 | The study measures static plasma concentrations of various androgens (including androstenedione) in pigs but does not report pharmacokinetic parameters (CL, V, t1/2) for androstanolone. |
| popPK | Noé_1992 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of levonorgestrel and ethinylestradiol, not androstanolone. |
| popPK | Olsson_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone, not androstanolone. |
| popPK | Parks_1998 | irrelevant | 0 | 0 | The study focuses on the metabolism of testosterone in fathead minnows, not the pharmacokinetics of androstanolone. |
| popPK | Pirog_1999 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of DHT metabolism in human liver and does not report pharmacokinetic parameters for androstanolone. |
| popPK | Prabhakar_2022 | irrelevant | 0 | 0 | The study is an in silico screening for 5α-reductase inhibitors and does not report pharmacokinetic parameters for androstanolone. |
| popPK | Pugeat_1989 | irrelevant | 0 | 0 | The paper is a review of androgen mechanisms and metabolism in women, focusing on testosterone and DHEA, and does not report quantitative pharmacokinetic parameters for androstanolone. |
| popPK | Robitaille_2020 | irrelevant | 0 | 0 | The paper is a review of 5α-reductase functions and inhibitors, not a pharmacokinetic study of androstanolone, and contains no PK parameters for the drug. |
| popPK | Ross_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone, not androstanolone. |
| popPK | Roth_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone undecanoate and its metabolites (testosterone, DHT), not androstanolone. |
| PD | Rybczynska_2009 | not_relevant | 4 | 3 | The paper reports a rank order of potency and a single IC50 value for progesterone, but does not provide numeric PD parameters (IC50, Ki, or dose-response curve data) for androstanolone. |
| popPK | Samojlik_1984 | irrelevant | 0 | 0 | The study focuses on testosterone, DHT, and 3 alpha-androstanediol, not androstanolone, and does not report PK parameters for the target drug. |
| popPK | Sato_2017 | irrelevant | 0 | 0 | The study investigates the effects of Dioscorea esculenta on insulin sensitivity and sex steroid hormone levels in rats, but does not report pharmacokinetic parameters for androstanolone. |
| popPK | Shanmuganathan_2026 | irrelevant | 0 | 0 | The paper is a review of testosterone and cardiovascular health, not a pharmacokinetic study of androstanolone. |
| popPK | Suzuki_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of finasteride and its effect on DHT, not androstanolone. |
| popPK | Swink_2021 | irrelevant | 0 | 0 | The study measures serum concentrations of androgens (DHEA, androstenedione, testosterone, DHT) in foals but does not report pharmacokinetic parameters (CL, V, ka) for androstanolone. |
| popPK | Tatara_2025 | irrelevant | 0 | 0 | The study investigates the effects of Dioscorea esculenta on testicular function and steroid hormone concentrations in diabetic rats, not the pharmacokinetics of androstanolone. |
| popPK | Turner_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone undecanoate, not androstanolone. |
| popPK | Vermeulen_1979 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of testosterone, androstenedione, and dihydrotestosterone, not androstanolone. |
| popPK | Vierhapper_2003 | irrelevant | 0 | 0 | The study measures production rates and metabolic clearance of testosterone and dihydrotestosterone, not androstanolone. |
| popPK | Wang_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dihydrotestosterone (DHT), not androstanolone. |
| popPK | Wang_2000 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone, not androstanolone. |
| popPK | Wang_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone, not androstanolone. |
| popPK | Wang_2016 | irrelevant | 0 | 0 | The study focuses on a multivalent peptoid conjugate (MPC6) and ethisterone, not androstanolone, and does not report PK parameters for androstanolone. |
| popPK | Weinbauer_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone enanthate and dihydrotestosterone enanthate, not androstanolone. |
| popPK | Yin_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone undecanoate, not androstanolone. |
| popPK | Yin_2012_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone undecanoate, not androstanolone. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bandrostanolone%5D&amp;body=Drug%3A%20androstanolone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_androstanolone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
