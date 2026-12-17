<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Human albumin microspheres&quot;}]"></div>

# Human albumin microspheres

- **generic name:** Human albumin microspheres
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14148](https://go.drugbank.com/drugs/DB14148) · **PubChem:** none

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
| 2026-12-14 15:33 | 5:03 | 0/0/0 | 0/0/0 | 0/0/0 | 134,621/9,958 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 13 matched, 80 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chen_2018.pdf` | Chen LC et al., Biodistribution, Pharmacokinetics and E…, In vivo (Athens, Greece) (2018) | popPK | 8 | [10.21873/invivo.11277](https://doi.org/10.21873/invivo.11277) | [29695562](https://pubmed.ncbi.nlm.nih.gov/29695562) | The study reports quantitative pharmacokinetic parameters (T1/2, AUC) and biodistribution data for human serum albumin microspheres in rats. |

<sub>queue written 2026-12-14 15:33 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abd_2022 | irrelevant | 0 | 0 | The study uses microspheres as fluorescent tracers to study cardiac lymphatic function in zebrafish, not as a pharmacokinetic study of human albumin microspheres. |
| popPK | Armstrong_1988 | irrelevant | 0 | 0 | The paper discusses muscle blood flow using radiolabeled microspheres as a measurement tool, not the pharmacokinetics of the drug human_albumin_microspheres. |
| popPK | Bedussi_2018 | irrelevant | 0 | 0 | The study investigates cerebrospinal fluid flow dynamics using microspheres as tracers, not the pharmacokinetics of human albumin microspheres as a drug. |
| popPK | Chang_2009 | irrelevant | 0 | 0 | The paper is a review of cytokine fusion proteins and does not report quantitative pharmacokinetic parameters for human_albumin_microspheres. |
| popPK | Chen_2014 | irrelevant | 0 | 0 | The study investigates brucine-loaded nanoparticles-in-microspheres, not human_albumin_microspheres. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The paper describes GelMA microrobots for DNA vaccine delivery, not human albumin microspheres, and contains no PK parameters for the target drug. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The study focuses on MXene-based microspheres for the delivery of Kartogenin and stem cells, not human_albumin_microspheres. |
| popPK | Cheng_2025 | irrelevant | 0 | 0 | The paper describes a heparin-grafted chitosan-cellulose composite microsphere for hemoperfusion, not human albumin microspheres, and reports in vitro adsorption capacities rather than pharmacokinetic parameters. |
| popPK | Correll_2021 | irrelevant | 0 | 0 | The paper is a review of long-acting injectable antipsychotics and does not study human_albumin_microspheres. |
| popPK | Cárdenas_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 6-methylcoumarin (6MC) in microspheres, not human_albumin_microspheres. |
| popPK | Eksborg_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of doxorubicin and 4'epi-doxorubicin, not human_albumin_microspheres. |
| popPK | Fan_2016 | irrelevant | 0 | 0 | The paper studies docetaxel and curcumin loaded nanofibrous microspheres, not human albumin microspheres. |
| popPK | Fazio_1981 | irrelevant | 0 | 0 | The study uses human albumin microspheres as a diagnostic tracer to measure mucociliary clearance, not to characterize the pharmacokinetics of the microspheres themselves. |
| popPK | Fix_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of PEGylated ultrasound contrast agents (microbubbles) in rats, not human_albumin_microspheres. |
| popPK | Fleten_2022 | irrelevant | 0 | 0 | The study focuses on cabazitaxel-loaded nanoparticles in alginate microspheres, not human_albumin_microspheres. |
| popPK | Fuchs_2017 | irrelevant | 0 | 0 | The paper is a review of drug-eluting microspheres for chemoembolization and does not report specific quantitative PK parameters for human_albumin_microspheres. |
| popPK | Georgakopoulou_2023 | irrelevant | 0 | 0 | The study uses microspheres as a tool to induce microinfarcts and measures the clearance of endogenous blood proteins (IgG), not the pharmacokinetics of human albumin microspheres. |
| popPK | Guo_2016 | irrelevant | 0 | 0 | The study investigates tetrandrine-loaded chitosan microspheres, not human_albumin_microspheres. |
| popPK | Huber_2003 | irrelevant | 0 | 0 | The study investigates gene delivery enhancement using human albumin microspheres as a contrast agent in rabbits, not the pharmacokinetics of the drug itself. |
| popPK | Jindal_2023 | irrelevant | 0 | 0 | The paper is a general review of long-acting parenteral drug delivery systems and does not report specific pharmacokinetic parameters for human_albumin_microspheres. |
| popPK | Kang_2009 | irrelevant | 0 | 0 | The paper is a review on chitosan microspheres for nasal vaccine delivery and does not report pharmacokinetic parameters for human_albumin_microspheres. |
| popPK | Karade_2018 | irrelevant | 0 | 0 | The study investigates curcumin microspheres, not human_albumin_microspheres. |
| popPK | Kee_2008 | irrelevant | 0 | 0 | The paper studies papaverine-loaded liposomes, not human_albumin_microspheres. |
| popPK | Kerr_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of doxorubicin (the drug payload), not human albumin microspheres (the carrier), and does not report PK parameters for the albumin itself. |
| popPK | Korsic_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of idarubicin (and its metabolite idarubicinol) loaded in microspheres, not human_albumin_microspheres. |
| popPK | Kyziridis_2022 | irrelevant | 0 | 0 | The paper is a review of long-acting injectable antipsychotics (e.g., risperidone, olanzapine) and does not contain data for human_albumin_microspheres. |
| popPK | Lapidot_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of naloxone, not human_albumin_microspheres. |
| popPK | LeBlanc_1989 | irrelevant | 0 | 0 | The study investigates uterine clearance mechanisms in mares using microspheres as tracers, not the pharmacokinetics of human albumin microspheres as a drug. |
| popPK | Leitner_2021 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on protein corona formation on nanoparticles, not a pharmacokinetic study of human_albumin_microspheres. |
| popPK | Lewis_2020 | irrelevant | 0 | 0 | The study evaluates doxorubicin and irinotecan loaded microspheres, not human_albumin_microspheres. |
| popPK | Li_2015 | irrelevant | 0 | 0 | The paper studies mannan-decorated thiolated Eudragit microspheres for nasal vaccination, not human albumin microspheres, and reports immunological outcomes rather than pharmacokinetic parameters. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The study focuses on rapamycin-encapsulated nanoparticles, not human_albumin_microspheres, and does not report PK parameters for the target drug. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The paper describes a nanomicelle-hydrogel microsphere system for osteoarthritis and does not report pharmacokinetic parameters for human albumin microspheres. |
| popPK | Liu_2014 | irrelevant | 0 | 0 | The study investigates lidocaine-loaded PLGA microspheres, not human albumin microspheres. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper is a review of natural polysaccharide microspheres for ocular delivery and does not report pharmacokinetic parameters for human albumin microspheres. |
| popPK | Long_2024 | irrelevant | 0 | 0 | The study investigates puerarin-loaded poly(lactic acid) microspheres, not human_albumin_microspheres. |
| popPK | Mahajan_2014 | irrelevant | 0 | 0 | The study investigates xyloglucan microspheres for Montelucast delivery, not human_albumin_microspheres. |
| popPK | Mao_2024 | irrelevant | 0 | 0 | The study focuses on Gelatin microspheres for diabetic wound healing in rats and does not involve human albumin microspheres or their pharmacokinetics. |
| popPK | Melchiorre_2018 | irrelevant | 0 | 0 | The paper is a review of drug-eluting bead TACE (DEB-TACE) for hepatocellular carcinoma and does not report quantitative pharmacokinetic parameters for human_albumin_microspheres. |
| popPK | Mitrasinovic_2003 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of microglial phagocytosis using fluorescent microspheres as a substrate, not a pharmacokinetic study of human albumin microspheres. |
| popPK | Mohammad_2026 | irrelevant | 0 | 0 | The study focuses on immunotherapy agents (CpG-STAT3ASO) and does not report pharmacokinetic parameters for human_albumin_microspheres. |
| popPK | Muñoz_2016 | irrelevant | 0 | 0 | The paper describes gadolinium-decorated silica microspheres as MRI probes, not human albumin microspheres, and contains no pharmacokinetic parameters. |
| popPK | Newton_1986 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of inhaled 51Cr-labeled polystyrene latex microspheres, not human_albumin_microspheres. |
| popPK | Ng_2005 | irrelevant | 0 | 0 | The paper is a study on gene therapy for renal inflammation in rats and does not involve the drug human_albumin_microspheres or its pharmacokinetics. |
| popPK | Pacifici_1992 | irrelevant | 0 | 0 | The paper is a review of methods for determining drug binding, and human albumin microspheres are mentioned only as a technique for assaying protein binding, not as the subject drug for PK parameter estimation. |
| popPK | Przyborowski_1982 | irrelevant | 2 | 0 | The paper describes a preparation method and qualitative biodistribution characteristics (short clearance, high lung uptake) but does not report quantitative pharmacokinetic parameters (CL, V, t1/2) for the drug itself. |
| popPK | Qiu_2025 | irrelevant | 0 | 0 | The paper describes a mechanical platform for microsphere transport and does not report pharmacokinetic parameters for human albumin microspheres. |
| popPK | Reichen_1988 | irrelevant | 0 | 0 | The study investigates hepatic function in rats using microspheres as a diagnostic tool for shunting, not as the subject drug for PK parameter estimation. |
| popPK | Schneider_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of octreotide, not human_albumin_microspheres. |
| popPK | Shi_2024 | irrelevant | 0 | 0 | The paper is a review of luteolin, not a study on human_albumin_microspheres, and contains no PK parameters for the target drug. |
| popPK | Simkin_1995 | irrelevant | 0 | 0 | The paper discusses synovial perfusion methods and mentions radiolabeled microspheres only as a comparator unsuitable for human use, without reporting PK parameters for human albumin microspheres. |
| popPK | Sun_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rotigotine, not human_albumin_microspheres. |
| popPK | Swabb_1982 | irrelevant | 0 | 0 | The study investigates intestinal transport mechanisms in rabbits using radioactive microspheres as a flow marker, not the pharmacokinetics of human albumin microspheres. |
| popPK | Szymendera_1977 | irrelevant | 1 | 0 | The study is a pathological/toxicological assessment of lung changes in mice and does not report quantitative pharmacokinetic parameters (CL, V, ka) or a compartmental model. |
| popPK | Tan_2023 | irrelevant | 0 | 0 | The study investigates rivaroxaban-loaded microspheres, not human_albumin_microspheres. |
| popPK | Tanaka_2025 | irrelevant | 0 | 0 | The study investigates hydroxyapatite microspheres, not human albumin microspheres, and focuses on pleurodesis efficacy rather than pharmacokinetic parameters. |
| popPK | Thakur_2022 | irrelevant | 0 | 0 | The study investigates carboplatin microspheres, not human_albumin_microspheres. |
| popPK | Todisco_1987 | irrelevant | 0 | 0 | The study focuses on the biodegradability and proteolytic activity of inhaled particles, not on the pharmacokinetic disposition parameters (CL, V, etc.) of human albumin microspheres. |
| popPK | Todisco_1990 | irrelevant | 0 | 0 | The study investigates the physical fate and mucociliary clearance of albumin microspheres as diagnostic particles, not their pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Torrado_2008 | irrelevant | 0 | 0 | The paper is a review of Amphotericin B formulations and does not study human_albumin_microspheres. |
| popPK | Wang_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of danofloxacin mesylate microspheres, not human albumin microspheres. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of triptolide PLGA microspheres, not human albumin microspheres. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The paper describes a material science study on potassium-removing microspheres for hyperkalemia, not the pharmacokinetics of human albumin microspheres. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study focuses on irinotecan-loaded microspheres (NAMs, DC Beads, CalliSpheres) and is an in-vitro comparison, not a pharmacokinetic study of human_albumin_microspheres. |
| popPK | Widder_1987 | irrelevant | 0 | 0 | The paper describes magnetite albumin microspheres (MAM) as an MRI contrast agent, not the drug human_albumin_microspheres, and focuses on magnetic resonance imaging properties rather than pharmacokinetic parameters. |
| popPK | Wood_1979 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propranolol in rats, using microspheres only as a diagnostic tool to measure intrahepatic shunting, not as the subject drug. |
| popPK | Wu_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of esculin microspheres, not human_albumin_microspheres. |
| popPK | Wu_2025 | irrelevant | 0 | 0 | The paper studies cisplatin-hydroxyapatite-gelatin composite microspheres, not human_albumin_microspheres. |
| popPK | Xu_2016 | irrelevant | 0 | 0 | The study investigates clarithromycin-loaded microspheres, not human_albumin_microspheres. |
| popPK | Xu_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ivermectin microspheres, not human_albumin_microspheres. |
| popPK | Yang_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tilmicosin microspheres, not human albumin microspheres. |
| popPK | Yasukawa_2004 | irrelevant | 0 | 0 | The paper is a general review of drug delivery systems for vitreoretinal diseases and does not report specific pharmacokinetic parameters for human albumin microspheres. |
| popPK | Yu_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of recombinant human growth hormone (rhGH) loaded in PLGA microspheres, not human albumin microspheres. |
| popPK | Yutong_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of goserelin acetate microspheres, not human albumin microspheres. |
| popPK | Zee-Cheng_1989 | irrelevant | 0 | 0 | The paper is a general review of anticancer drug delivery methods and does not report specific pharmacokinetic parameters for human_albumin_microspheres. |
| popPK | Zhang_2018 | irrelevant | 0 | 0 | The study investigates agomelatine-loaded PLGA microspheres, not human_albumin_microspheres. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The study focuses on tirapazamine-loaded microspheres, not human_albumin_microspheres. |
| popPK | van_2020 | irrelevant | 0 | 0 | The study investigates the mechanism of angiophagy using polystyrene microspheres and fibrin clots in rats, not the pharmacokinetics of human albumin microspheres. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhuman_albumin_microspheres%5D&amp;body=Drug%3A%20human_albumin_microspheres%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_human_albumin_microspheres%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
