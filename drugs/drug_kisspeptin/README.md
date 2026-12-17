<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Kisspeptin&quot;}]"></div>

# Kisspeptin

- **generic name:** Kisspeptin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19112](https://go.drugbank.com/drugs/DB19112) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Kisspeptin">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| kisspeptin | parent | 5857.52 | C258H401N79O78 | PubChem | [71306396](https://pubchem.ncbi.nlm.nih.gov/compound/71306396) | Abbara_2020, Dhillo_2005 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'mean metabolic c…</sub> | [Dhillo_2005_reference](drugs/drug_kisspeptin/Kisspeptin_Dhillo2005_reference.md) | — | 1-compartment (no model) | 2 | Dhillo WS et al., Kisspeptin-54 stimulates the hypothalam…, The Journal of clinical end… (2005) | [10.1210/jc.2005-1468](https://doi.org/10.1210/jc.2005-1468) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Abbara_2020_ha](drugs/drug_kisspeptin/Kisspeptin_Abbara2020_ha.md) | — | 1-compartment (no model) | 2 | Abbara A et al., Kisspeptin receptor agonist has therape…, The Journal of clinical inv… (2020) | [10.1172/JCI139681](https://doi.org/10.1172/JCI139681) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ healthy](drugs/drug_kisspeptin/Kisspeptin_Abbara2020_healthy.md) | — | 1-compartment (no model) | 2 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ kp54_9_6_nmol_kg](drugs/drug_kisspeptin/Kisspeptin_Abbara2020_kp54_9_6_nmol_kg.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ mvt_602_0_01_nmol_kg](drugs/drug_kisspeptin/Kisspeptin_Abbara2020_mvt_602_0_01_nmol_kg.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ mvt_602_0_03_nmol_kg](drugs/drug_kisspeptin/Kisspeptin_Abbara2020_mvt_602_0_03_nmol_kg.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ pcos](drugs/drug_kisspeptin/Kisspeptin_Abbara2020_pcos.md) | — | 1-compartment (no model) | 1 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Abbara_2020_LH](drugs/drug_kisspeptin/pd_Abbara_2020_LH.md) | LH ← MVT-602 · stimulation effect | — | Abbara A et al., Kisspeptin receptor agonist has therape…, The Journal of clinical inv… (2020) | [10.1172/JCI139681](https://doi.org/10.1172/JCI139681) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from keyword rules on the title and abstract — no LLM answer yet).">rat</span> | [Silvestre_2008_insulin](drugs/drug_kisspeptin/pd_Silvestre_2008_insulin.md) | insulin secretion ← kisspeptin-13 · direct sigmoid Emax (Hill) effect | — | Silvestre RA et al., Kisspeptin-13 inhibits insulin secretio…, The Journal of endocrinology (2008) | [10.1677/JOE-07-0454](https://doi.org/10.1677/JOE-07-0454) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhang_2008_depolarization](drugs/drug_kisspeptin/pd_Zhang_2008_depolarization.md) | depolarization ← kisspeptin · direct Emax (saturable) effect | — | Zhang C et al., Kisspeptin depolarizes gonadotropin-rel…, The Journal of neuroscience… (2008) | [10.1523/JNEUROSCI.5352-07.2008](https://doi.org/10.1523/JNEUROSCI.5352-07.2008) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 08:29 | 23:20 | 1/6/0 | 3/0/0 | 0/0/0 | 631,270/123,636 | einfracz / qwen3.8-27b | 13 | 8/5 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 81 matched, 72 returned
- **screened:** 13  ·  **relevant:** 2
- **records:** 7  ·  extracted 0  ·  needs review 1  ·  rejected 6  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Dhillo_2005.pdf` | Dhillo WS et al., Kisspeptin-54 stimulates the hypothalam…, The Journal of clinical end… (2005) | popPK | 10 | [10.1210/jc.2005-1468](https://doi.org/10.1210/jc.2005-1468) | [16174713](https://pubmed.ncbi.nlm.nih.gov/16174713) | The study reports quantitative pharmacokinetic parameters (half-life, clearance, volume of distribution) for kisspeptin-54 in human males. |
| `Kogame_2020.pdf` | Kogame A et al., Pharmacokinetic and pharmacodynamic mod…, Biopharmaceutics & drug dis… (2020) | popPK | 8 | [10.1002/bdd.2245](https://doi.org/10.1002/bdd.2245) | [32562504](https://pubmed.ncbi.nlm.nih.gov/32562504) | The study reports PK/PD modeling for a kisspeptin analog (TAK-448) in rats, but the specific numeric parameter values are not present in the provided evidence. |
| `Liu_2013.pdf` | Liu Z et al., LC-MS/MS quantification of a neuropepti…, Journal of chromatography.… (2013) | popPK | 8 | [10.1016/j.jchromb.2013.02.027](https://doi.org/10.1016/j.jchromb.2013.02.027) | [23524040](https://pubmed.ncbi.nlm.nih.gov/23524040) | The study reports the pharmacokinetics of kisspeptin-10 in rats, but specific quantitative disposition parameters (CL, V, t1/2) are not explicitly listed in the text, only qualitative descriptions of rapid elimination and stability half-lives. |
| `Moriya_2019.pdf` | Moriya Y et al., The Enhancement of Subcutaneous First-P…, Drug metabolism and disposi… (2019) | popPK | 8 | [10.1124/dmd.119.087148](https://doi.org/10.1124/dmd.119.087148) | [31201213](https://pubmed.ncbi.nlm.nih.gov/31201213) | The study reports pharmacokinetics for a kisspeptin analog (TAK-448) in rats, but the specific numeric parameter values are not present in the provided evidence text. |
| `Tanaka_2018.pdf` | Tanaka A et al., Evaluation of pharmacokinetics/pharmaco…, European journal of pharmac… (2018) | popPK | 8 | [10.1016/j.ejphar.2018.01.012](https://doi.org/10.1016/j.ejphar.2018.01.012) | [29355559](https://pubmed.ncbi.nlm.nih.gov/29355559) | The study reports PK/PD profiles for kisspeptin analogs in rats, but specific quantitative parameter values (CL, V, etc.) are not present in the provided abstract text. |

<sub>queue written 2026-12-15 08:25 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbara_2024 | irrelevant | 2 | 1 | The study reports pharmacokinetics for MVT-602, a kisspeptin receptor agonist, rather than the native drug kisspeptin itself, and only provides a half-life range without full disposition parameters. |
| popPK | Beaudou_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic effects (reproductive function) of a kisspeptin analog in mice and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for kisspeptin. |
| popPK | Beltramo_2015 | irrelevant | 0 | 0 | The paper describes the design and biological activity (LH/FSH release) of kisspeptin analogs but does not report quantitative pharmacokinetic parameters (CL, V, t1/2) for kisspeptin itself. |
| popPK | Curtis_2010 | irrelevant | 2 | 0 | The study reports pharmacodynamic effects (LH/testosterone levels) and relative bioactivity of a kisspeptin analog, but does not provide quantitative pharmacokinetic parameters (CL, V, t1/2) for kisspeptin itself. |
| popPK | Decourt_2016 | irrelevant | 2 | 0 | The study reports pharmacodynamic endpoints (LH/FSH levels, ovulation, puberty timing) and in vitro potency (EC50) for a kisspeptin analog, but does not provide quantitative pharmacokinetic parameters (CL, V, ka, t1/2) for the drug itself. |
| popPK | Dinh_2023 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of a kisspeptin receptor antagonist on uremic cardiomyopathy in rats, not the pharmacokinetic parameters of kisspeptin itself. |
| popPK | EFSA_2023 | irrelevant | 0 | 0 | The paper is a risk assessment for bisphenol A (BPA) and does not contain pharmacokinetic data for kisspeptin. |
| popPK | Erdogan-Yildirim_2024 | irrelevant | 0 | 0 | The paper is a GWAS study on genetic determinants of Anti-Müllerian Hormone (AMH) levels in Samoan women and does not report pharmacokinetic parameters for kisspeptin. |
| popPK | Erdogan-Yildirim_2025 | irrelevant | 0 | 0 | The paper is a genome-wide association study (GWAS) of anti-Müllerian hormone (AMH) levels in Samoan women and does not report pharmacokinetic parameters for kisspeptin. |
| popPK | Fraile-Martínez_2026 | irrelevant | 0 | 0 | The paper is a narrative review on intermittent fasting and sex differences, with no pharmacokinetic data or quantitative disposition parameters for kisspeptin. |
| popPK | Gou_2025 | irrelevant | 0 | 0 | The paper is a review of reproductive dysfunction in hemodialysis and mentions kisspeptin only as a future therapeutic target, without reporting any pharmacokinetic parameters. |
| popPK | Gutiérrez-Pascual_2009 | irrelevant | 0 | 0 | The study focuses on structure-activity relationships and functional assays (EC50, LH response) rather than pharmacokinetic disposition parameters. |
| popPK | Kleynhans_2025 | irrelevant | 2 | 1 | The study reports the pharmacokinetics of a radiolabeled DOTA-conjugate of kisspeptin-10 (a radiopharmaceutical) in rats, not the disposition parameters of native kisspeptin itself. |
| popPK | Kogame_2020 | relevant | 8 | 0 | The study reports PK/PD modeling for a kisspeptin analog (TAK-448) in rats, but the specific numeric parameter values are not present in the provided evidence. |
| popPK | Liu_2013 | relevant | 8 | 2 | The study reports the pharmacokinetics of kisspeptin-10 in rats, but specific quantitative disposition parameters (CL, V, t1/2) are not explicitly listed in the text, only qualitative descriptions of rapid elimination and stability half-lives. |
| popPK | Luo_2026 | irrelevant | 0 | 0 | The paper is a review of traditional Chinese medicine for central precocious puberty and mentions kisspeptin only as part of a signaling pathway, without reporting any pharmacokinetic parameters. |
| popPK | Lyubimov_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of receptor activation (NPFF2R) by kisspeptin, not a pharmacokinetic study reporting disposition parameters. |
| popPK | MacLean_2014 | irrelevant | 2 | 0 | The study evaluates TAK-448, a kisspeptin analog, rather than kisspeptin itself, and no quantitative PK parameters (CL, V, Q) are provided in the evidence. |
| popPK | Min_2015 | irrelevant | 0 | 0 | The study is a mechanistic investigation of RF9's interaction with the kisspeptin receptor (KISS1R) and does not report pharmacokinetic parameters (CL, V, t1/2) for kisspeptin itself. |
| popPK | Moriya_2019 | relevant | 8 | 0 | The study reports pharmacokinetics for a kisspeptin analog (TAK-448) in rats, but the specific numeric parameter values are not present in the provided evidence text. |
| popPK | Ozdemir_2025 | irrelevant | 0 | 0 | The study investigates the effect of bazedoxifene and fulvestrant on ovarian hyperstimulation syndrome in rats and does not report pharmacokinetic parameters for kisspeptin. |
| popPK | Park_2023 | irrelevant | 0 | 0 | The study focuses on the reproductive effects of estradiol benzoate on Kiss1 expression and does not report pharmacokinetic parameters for kisspeptin itself. |
| popPK | Sawyer_2011 | irrelevant | 0 | 0 | The study investigates the vasoactive physiological effects of kisspeptin-10 in mice, not its pharmacokinetic disposition parameters. |
| popPK | Scott_2013 | irrelevant | 0 | 0 | The study investigates TAK-683 (a metastin analogue), not kisspeptin, and no quantitative PK parameters for kisspeptin are reported. |
| popPK | Sergeeva_2022 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study on tachykinins and histaminergic neurons in mouse brain slices, containing no pharmacokinetic data for kisspeptin. |
| popPK | Steyn_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of luteinizing hormone (LH) in mice, using kisspeptin only as a biological context (via Gpr54 knockout) rather than as the subject drug for PK parameter extraction. |
| popPK | Talbi_2026 | irrelevant | 0 | 0 | The paper is a neurophysiological study on the metabolic role of Kiss1 neurons in mice, not a pharmacokinetic study of kisspeptin drug disposition. |
| popPK | Tanaka_2018 | relevant | 8 | 2 | The study reports PK/PD profiles for kisspeptin analogs in rats, but specific quantitative parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Taş_2026 | irrelevant | 0 | 0 | The study focuses on the synthesis and in vitro/in vivo imaging properties of radiolabeled kisspeptin analogs for cancer therapy, not on the quantitative pharmacokinetic parameters (CL, V, etc.) of endogenous kisspeptin. |
| popPK | Ten_2010 | irrelevant | 0 | 0 | The study investigates the physiological effects of kisspeptin-10 on renal function (water/sodium excretion) and hormone levels, not its pharmacokinetic disposition parameters (CL, V, t1/2). |
| popPK | Terse_2021 | irrelevant | 2 | 0 | The study is a safety evaluation in dogs that uses LH as a surrogate marker due to rapid clearance, and does not report quantitative PK parameters (CL, V, t1/2) for kisspeptin itself. |
| popPK | Verma_2014 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology investigation of kisspeptin's mechanism of action on GnRH neurons, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The study reports PK parameters for GS1-144, not kisspeptin; kisspeptin is only mentioned as part of the physiological pathway (KNDy neurons) and LH is the PD marker. |
| popPK | Wylie_2018 | irrelevant | 0 | 0 | The study is a mechanistic endocrinology experiment in fish measuring gene expression, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for kisspeptin. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on neuropeptide receptor identification in Aplysia, not a pharmacokinetic study of kisspeptin. |
| popPK | Ye_2026 | irrelevant | 0 | 0 | The paper investigates the association between smoking (measured via cotinine) and premature ovarian insufficiency, and does not study the pharmacokinetics of kisspeptin. |
| popPK | Zhang_2008 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of kisspeptin's mechanism of action on GnRH neurons, not a pharmacokinetic study. |
| popPK | Zhang_2009 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of receptor signaling mechanisms in neurons, not a pharmacokinetic study reporting disposition parameters for kisspeptin. |
| popPK | de_2019 | irrelevant | 0 | 0 | This is a systematic review and meta-analysis of kisspeptin levels as a biomarker in PCOS, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bkisspeptin%5D&amp;body=Drug%3A%20kisspeptin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_kisspeptin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 08:26 UTC</sub>
