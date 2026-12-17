<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Kappadione&quot;}]"></div>

# Kappadione

- **generic name:** Kappadione
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB09332](https://go.drugbank.com/drugs/DB09332) · **PubChem:** [CID 8555](https://pubchem.ncbi.nlm.nih.gov/compound/8555)
- **molar mass:** 422.084 g/mol (C11H8Na4O8P2) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Kappadione">Wikipedia</a></small></p>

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
| 2026-12-16 13:46 | 1:54 | 0/0/0 | 0/0/0 | 0/0/0 | 78,817/4,611 | einfracz / qwen4.0-35b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 30 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hu_1995.pdf` | Hu OY et al., Determination of anticancer drug vitami…, Journal of chromatography.… (1995) | popPK | 5 | [10.1016/0378-4347(94)00572-m](https://doi.org/10.1016/0378-4347(94)00572-m) | [7633606](https://pubmed.ncbi.nlm.nih.gov/7633606) | A pilot PK study of menadione (VK3) in rabbits using a two-compartment model is described, but the abstract is truncated and only one numeric value (half-life of menadiol transformation, 2.60 min) is visible; full PK parameters (CL, V, etc.) are not present in the provided evidence. |

<sub>queue written 2026-12-16 13:46 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akabane_2011 | irrelevant | 0 | 0 | The drug studied is FK3453, not kappadione; kappadione (menadione) is only mentioned as an AO inhibitor in mechanistic experiments. |
| popPK | Chow_1992 | irrelevant | 0 | 0 | Vitamin K3 (menadione) is used as a hepatic injury inducer; the PK study measures propranolol disposition, not menadione/kappadione pharmacokinetics. |
| popPK | Cui_2005 | irrelevant | 0 | 0 | The paper studies metabolism of NDPS (a fungicide), not kappadione; menadione is only mentioned as an enzyme inhibitor tool, and no pharmacokinetic parameters are reported. |
| popPK | Cuéllar-Cruz_2009 | irrelevant | 0 | 0 | This paper studies oxidative stress responses of fungal pathogens to menadione; it is not a pharmacokinetic study and reports no disposition parameters for kappadione. |
| popPK | Diaz_2000 | irrelevant | 0 | 0 | The paper studies 3-methylindole (skatole) metabolism in pigs; kappadione is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Haslam_2017 | irrelevant | 0 | 0 | This paper is about Nrf2 activation and oxidative stress in human hair follicles; kappadione is not studied and no pharmacokinetic parameters are reported. |
| popPK | Hassan_2013 | irrelevant | 1 | 0 | This is a book chapter about Menadione (vitamin K3), not kappadione, and contains no quantitative PK parameter values. |
| popPK | Hu_1995 | relevant | 5 | 2 | A pilot PK study of menadione (VK3) in rabbits using a two-compartment model is described, but the abstract is truncated and only one numeric value (half-life of menadiol transformation, 2.60 min) is visible; full PK parameters (CL, V, etc.) are not present in the provided evidence. |
| popPK | Hu_1996 | irrelevant | 0 | 0 | The study concerns menadione (vitamin K3), not kappadione; kappadione is not the subject drug. |
| popPK | Lee_2009 | irrelevant | 0 | 0 | The paper studies 2'-benzoyloxycinnamaldehyde (BCA) and its metabolites in rats; kappadione is not the subject drug and is not mentioned as a study compound. |
| popPK | Liu_2011 | irrelevant | 0 | 0 | This is an in vitro metabolic enzyme identification study of bisdesoxyolaquindox (a metabolite of olaquindox), not a pharmacokinetic study of kappadione; no PK disposition parameters are reported. |
| popPK | Liubimov_1992 | irrelevant | 0 | 0 | The study concerns thiopental sodium pharmacokinetics; kappadione (menadione) is only mentioned as a vitamin K preparation modulating enzyme activity, not as the subject drug with PK parameters reported. |
| popPK | Luzzi_1991 | irrelevant | 0 | 0 | This paper studies alpha-thalassaemia protection against malaria; "menadione" is mentioned only as an oxidant, and there is no pharmacokinetic study of kappadione (menadione) whatsoever. |
| popPK | Mitchell_1974 | irrelevant | 0 | 0 | This paper concerns tritiated menadiol sodium diphosphate (Synkavit/T-MNDP) as a radiotherapeutic agent for cancer; it is not about kappadione and reports no pharmacokinetic disposition parameters (CL, V, Q, ka) for any drug of interest. |
| popPK | Miyai_2019 | irrelevant | 0 | 0 | This paper studies mitophagy in Fuchs endothelial corneal dystrophy using menadione as an oxidative stress inducer; it has no pharmacokinetic parameters and kappadione is not the study drug. |
| popPK | Moine_2018 | irrelevant | 0 | 0 | This is a review on glutathione depletion and intestinal calcium absorption; menadione (vitamin K3) is mentioned only as a GSH-depleting agent, not as a subject drug, and no pharmacokinetic parameters are reported. |
| popPK | Nishimuta_2013 | irrelevant | 0 | 0 | The paper studies haloperidol, mebendazole, and ziprasidone; kappadione is not the subject drug and no PK parameters for it are reported. |
| popPK | Obach_2012 | irrelevant | 0 | 0 | This is an in vitro mechanistic study of ziprasidone metabolism; kappadione (menadione) is only mentioned as an inhibitor of aldehyde oxidase, not as the study drug. |
| popPK | Redegeld_1991 | irrelevant | 1 | 0 | The drug studied is menadione (vitamin K3) and its glutathione conjugate thiodione, not kappadione; the clearance values reported are organ-level renal clearances in an isolated perfused rat kidney, not population-PK parameters for kappadione. |
| popPK | Rosemond_2004 | irrelevant | 0 | 0 | The study is about S-1360 (an HIV integrase inhibitor), not kappadione; it is an in-vitro enzymology study with no population-PK parameters for kappadione. |
| popPK | Roy_1996 | irrelevant | 0 | 0 | The drug studied is 5-nitroso-BP (2,4-diamino-6-benzyloxy-5-nitrosopyrimidine), not kappadione; kappadione is not mentioned in this paper. |
| popPK | Sahi_2008 | irrelevant | 0 | 0 | This is an in vitro study of aldehyde oxidase enzyme activity and inhibition across species; menadione is only one of seven AO inhibitor drugs tested, not the subject of a PK study, and no pharmacokinetic disposition parameters are reported. |
| popPK | Schofield_2000 | irrelevant | 0 | 0 | The study concerns DACA (an acridine-4-carboxamide anticancer agent) metabolism by aldehyde oxidase in vitro; kappadione is not the subject drug and no in vivo PK parameters are reported. |
| popPK | Shimoda_1998 | irrelevant | 0 | 0 | This is an in vitro study of timiperone and haloperidol carbonyl reduction in human liver cytosol; kappadione is not studied at all. |
| popPK | Waters_2022 | irrelevant | 0 | 0 | This paper concerns [18F]DHE as a ROS-detecting PET tracer and menadione as an oxidative stress inducer; kappadione is not studied and no pharmacokinetic disposition parameters are reported. |
| popPK | Zampol_2018 | irrelevant | 0 | 0 | This paper studies menadione (not kappadione) in a yeast model of Parkinson's disease; it is not a pharmacokinetic study and contains no disposition parameters. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The study concerns MET401, a c-Met inhibitor; kappadione is not the subject drug and no PK parameters for kappadione are reported. |
| popPK | Zoughaib_2024 | irrelevant | 0 | 0 | This is an in-vitro nanomedicine study on menadione-loaded solid lipid nanoparticles for anticancer therapy; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported for any drug. |
| popPK | von_1967 | irrelevant | 0 | 0 | no_text gate: only 94 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bkappadione%5D&amp;body=Drug%3A%20kappadione%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_kappadione%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
