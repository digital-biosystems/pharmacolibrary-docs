<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Epoetin delta&quot;}]"></div>

# Epoetin delta

- **generic name:** Epoetin delta
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11624](https://go.drugbank.com/drugs/DB11624) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: closed-form curve differs from R (Cmax 0.0%,…</sub> | [Knebel_2008_nlmixr2lib](drugs/drug_epoetin_delta/EpoetinDelta_Knebel2008_nlmixr2lib.md) | — | nonlinear / manual (no model) | 4 | Knebel W et al., Population pharmacokinetic modeling of…, Journal of clinical pharmac… (2008) | [10.1177/0091270008318218](https://doi.org/10.1177/0091270008318218) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 10:01 | 1:50 | 1/0/0 | 0/0/0 | 0/0/0 | 83,246/7,953 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 43 matched, 43 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Knebel_2008.pdf` | Knebel W et al., Population pharmacokinetic modeling of…, Journal of clinical pharmac… (2008) | popPK | 10 | [10.1177/0091270008318218](https://doi.org/10.1177/0091270008318218) | [18490498](https://pubmed.ncbi.nlm.nih.gov/18490498) | The evidence contains explicit population pharmacokinetic parameters (CL, V, ka) for epoetin delta in pediatric patients. |
| `Smith_2007.pdf` | Smith WB et al., Pharmacokinetics and pharmacodynamics o…, Clinical therapeutics (2007) | popPK | 10 | [10.1016/j.clinthera.2007.07.014](https://doi.org/10.1016/j.clinthera.2007.07.014) | [17825688](https://pubmed.ncbi.nlm.nih.gov/17825688) | The paper provides comprehensive quantitative pharmacokinetic parameters (Cmax, AUC, Cl, Vd, t1/2) for epoetin delta in both healthy volunteers and chronic kidney disease patients, with values explicitly listed in the text. |

<sub>queue written 2026-12-13 10:01 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Athanasiadou_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of epoetin beta, not epoetin delta. |
| popPK | Besarab_1992 | irrelevant | 2 | 2 | The study is conducted on Epoetin Beta (not Epoetin Delta) and reports dose requirements rather than quantitative compartmental PK parameters (CL, Vd) for the subject drug. |
| popPK | Bleuel_1996 | irrelevant | 0 | 0 | The study focuses on epoetin-beta (rhEPO) in dogs, rats, and mice, not epoetin_delta, which is a different specific drug/probe. |
| popPK | Chang_2019 | irrelevant | 0 | 0 | The study focuses on Methoxy Polyethylene Glycol-Epoetin Beta (PEG-EPO), not epoetin delta, and the data are mechanistic/immunological in mice rather than standard PK parameter estimation for the target drug. |
| popPK | Chang_2022 | irrelevant | 1 | 0 | The study focuses on PEGylated epoetin beta (methoxy polyethylene glycol-epoetin beta) in mice, not epoetin delta, and the provided evidence contains no numeric pharmacokinetic parameter values. |
| popPK | Chanu_2020 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of methoxy polyethylene glycol-epoetin beta (C.E.R.A.), not epoetin_delta. |
| popPK | Cheung_2000 | irrelevant | 0 | 0 | The study focuses on epoetin alfa (r-HuEPO), not the subject drug epoetin delta. |
| popPK | Choukroun_2012 | irrelevant | 0 | 0 | The study investigates the clinical outcomes of using epoetin-beta (a different drug) to treat anemia, rather than the pharmacokinetics of epoetin-delta. |
| popPK | Deicher_2004 | irrelevant | 0 | 0 | The paper is a review that explicitly states few data are available for epoetin-delta and provides no quantitative PK parameter values. |
| popPK | Del_2008 | irrelevant | 0 | 0 | The paper discusses CERA and other ESAs, not epoetin_delta, and provides no specific PK parameters for the target drug. |
| popPK | Fishbane_2007 | irrelevant | 0 | 0 | The study evaluates C.E.R.A. (methoxy polyethylene glycol-epoetin beta), not epoetin_delta. |
| popPK | Flaharty_1990 | irrelevant | 0 | 0 | The study investigates epoetin beta, not epoetin delta, as the subject drug. |
| popPK | Fujisaka_2006 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for epoetin beta, not the subject drug epoetin delta. |
| popPK | Halstenson_1991 | irrelevant | 0 | 0 | The study compares epoetin alfa and epoetin beta, but does not include data for the subject drug epoetin_delta. |
| popPK | Hayashi_1998 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of Epoetin beta, not epoetin_delta. |
| popPK | Hirata_2015 | irrelevant | 0 | 0 | The study investigates the renoprotective effects of epoetin beta pegol (CERA) in rats, not the pharmacokinetics of epoetin_delta. |
| popPK | Jarsch_2008 | irrelevant | 0 | 0 | The study characterizes receptor binding kinetics (SPR/competition binding) for C.E.R.A. and epoetin-beta, not the population pharmacokinetic parameters (CL, V, etc.) of epoetin_delta. |
| popPK | Kaupke_1990 | irrelevant | 0 | 0 | The study focuses on dialysis clearances of solutes (urea, creatinine, uric acid) in response to therapy, not the pharmacokinetic parameters (CL, V, t1/2) of the drug itself. |
| popPK | Kiss_1998 | irrelevant | 0 | 0 | The study investigates the immunological effects of recombinant human erythropoietin on complement receptor function, not its pharmacokinetic parameters. |
| popPK | Laville_2004 | irrelevant | 0 | 0 | The paper describes a clinical trial protocol for treating anemia with epoetin beta and does not report pharmacokinetic parameters for epoetin delta. |
| popPK | Lee_1992 | irrelevant | 0 | 0 | The study focuses on peritoneal transport and immune responses in CAPD patients, not on the pharmacokinetic disposition parameters of epoetin_delta. |
| popPK | Locatelli_2010 | irrelevant | 0 | 0 | The study reports on NT-proBNP as a prognostic marker and uses epoetin beta (not delta) as a treatment, containing no pharmacokinetic parameters for epoetin_delta. |
| popPK | Locatelli_2011 | irrelevant | 0 | 0 | This is a review article discussing erythropoiesis-stimulating agents in general and does not contain specific pharmacokinetic data for the drug epoetin_delta. |
| popPK | Macdougall_2003 | irrelevant | 0 | 0 | The study is a clinical trial for epoetin beta (not epoetin delta) and reports no pharmacokinetic parameters. |
| popPK | Marsili_2017 | irrelevant | 0 | 0 | The study focuses on the stability of epoetin alfa (a different drug than epoetin delta) and does not report quantitative pharmacokinetic parameters for epoetin delta. |
| popPK | Mouksassi_2025 | irrelevant | 0 | 0 | The study focuses on methoxy polyethylene glycol-epoetin β (C.E.R.A.), not epoetin_delta. |
| popPK | Okano_2011 | irrelevant | 1 | 0 | The study focuses on anti-doping detection methods (IEF-PAGE/SDS-PAGE) for epoetin kappa and does not report quantitative pharmacokinetic parameters such as clearance, volume, or compartmental models. |
| popPK | Rossert_2006 | irrelevant | 0 | 0 | The study focuses on clinical outcomes (CKD progression, GFR, quality of life) in patients treated with epoetin alfa, not on the pharmacokinetic disposition parameters of epoetin_delta. |
| popPK | Shahrokh_2011 | irrelevant | 0 | 0 | The paper describes glycosylation profiles of various erythropoietins and mentions clearance protection qualitatively but does not report quantitative pharmacokinetic parameters (CL, V, etc.) for epoetin_delta. |
| popPK | Silverberg_2001 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy of iron and erythropoietin for anemia correction, reporting hematocrit and hemoglobin changes rather than any pharmacokinetic parameters (clearance, volume, half-life) for epoetin_delta or any erythropoietin. |
| popPK | Silverberg_2005 | irrelevant | 0 | 0 | The study is a clinical outcome trial for epoetin beta (a different drug from the target epoetin delta) and contains no pharmacokinetic parameters for the target drug. |
| popPK | Sinclair_2013 | irrelevant | 0 | 0 | The paper is a general review of erythropoiesis stimulating agents and does not contain original quantitative pharmacokinetic data for epoetin delta. |
| popPK | Spinowitz_1991 | irrelevant | 0 | 0 | The study investigates dialyzer clearance of solutes (urea, creatinine) and heparin requirements in response to epoetin beta therapy, not the pharmacokinetic parameters (CL, V, t1/2) of epoetin_delta itself. |
| popPK | Storring_1998 | irrelevant | 1 | 0 | The study characterizes isoform composition and biological properties of epoetin alfa and beta via in-vitro/in-vivo assays without reporting quantitative PK parameters for epoetin_delta. |
| popPK | Sörgel_2009 | irrelevant | 0 | 0 | The study investigates HX575 (epoetin alfa) and epoetin beta, not epoetin delta. |
| popPK | Thaysen_1991 | irrelevant | 0 | 0 | The paper investigates pharmacokinetics of recombinant human erythropoietin (rhEPO), not epoetin_delta, and no specific numeric PK values are provided in the text. |
| popPK | Weiss_2000 | irrelevant | 0 | 0 | The study investigates the dosing frequency of epoetin beta (a different drug) for efficacy in anemia and does not report pharmacokinetic parameters for epoetin delta. |
| popPK | Yoon_2017 | irrelevant | 0 | 0 | The study investigates epoetin alfa, not the specified drug epoetin_delta. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bepoetin_delta%5D&amp;body=Drug%3A%20epoetin_delta%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_epoetin_delta%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
