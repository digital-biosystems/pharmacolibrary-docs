<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Egg phospholipids&quot;}]"></div>

# Egg phospholipids

- **generic name:** Egg phospholipids
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14233](https://go.drugbank.com/drugs/DB14233) · **PubChem:** none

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
| 2026-12-12 18:41 | 2:51 | 0/0/0 | 0/0/0 | 0/0/0 | 116,591/4,804 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 42 matched, 37 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ohhashi_1992.pdf` | Ohhashi T et al., Improvement of reconstitution of the Cl…, Biochimica et biophysica ac… (1992) | pd | 5 | [10.1016/0005-2736(92)90235-e](https://doi.org/10.1016/0005-2736(92)90235-e) | [1533790](https://www.ncbi.nlm.nih.gov/pubmed/1533790) | metadata signals extractable PD data (sigmoid) |
| `Reichert_2018.pdf` | Reichert CL et al., Concentration effect of Quillaja saponi…, Journal of colloid and inte… (2018) | pd | 4 | [10.1016/j.jcis.2018.01.105](https://doi.org/10.1016/j.jcis.2018.01.105) | [29482098](https://www.ncbi.nlm.nih.gov/pubmed/29482098) | metadata signals extractable PD data (Concentrationeffect) |

<sub>queue written 2026-12-12 18:41 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chidambaran_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propofol, not egg_phospholipids. |
| popPK | Deliconstantinos_1995 | irrelevant | 0 | 0 | The paper investigates the effect of cholesterol on nitric oxide synthase activity in endothelial membranes using egg lecithin liposomes as a control, not the pharmacokinetics of egg phospholipids as a drug. |
| popPK | Deshmukh_2027 | irrelevant | 0 | 0 | The paper is a review on electrospun nanofibers for biomedical applications and does not report pharmacokinetic parameters for egg phospholipids. |
| popPK | Duan_2022 | irrelevant | 0 | 0 | The study focuses on the formulation of amentoflavone particles using egg phospholipids as a carrier material and reports in vitro drug release and cytotoxicity, not the pharmacokinetics of egg phospholipids. |
| popPK | Dudhipala_2015 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of nisoldipine (subject drug), not egg phospholipids, which is merely an excipient in the nanoparticle formulation. |
| popPK | Dudhipala_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Candesartan cilexetil, using egg phospholipids (lecithin) only as an excipient for the nanoparticle formulation, not as the subject drug. |
| popPK | Dudhipala_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Rosuvastatin Calcium, where egg phospholipids (lecithin) are used merely as a formulation excipient rather than as the subject drug. |
| popPK | EFSA_2024 | irrelevant | 0 | 0 | The paper is a risk assessment for polybrominated diphenyl ethers (PBDEs), not a pharmacokinetic study of egg phospholipids. |
| popPK | Ganta_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of chlorambucil (a chemotherapeutic drug), not egg phospholipids, which is only mentioned as an excipient (egg lecithin) in the nanoemulsion formulation. |
| popPK | Goustard-Langelier_1999 | irrelevant | 0 | 0 | The study investigates tissue fatty acid composition and nutrient uptake, not the pharmacokinetic disposition (clearance, volume, half-life) of egg phospholipids as a drug. |
| popPK | Hellwich_1995 | irrelevant | 0 | 0 | The study investigates the in-vitro membrane binding properties of the drug oxprenolol, not the pharmacokinetics of egg phospholipids. |
| popPK | Jon_2025 | irrelevant | 0 | 0 | The paper is a review focused on Donepezil delivery systems and does not contain any pharmacokinetic data for egg phospholipids. |
| popPK | MacLaren_1997 | irrelevant | 0 | 0 | The paper discusses warfarin and lipid emulsions in the context of anticoagulation interference, not the pharmacokinetics of egg phospholipids. |
| popPK | Mauch_2011 | irrelevant | 0 | 0 | The study investigates bupivacaine toxicity and lipid emulsion effects in piglets; egg phospholipids are only an ingredient of the lipid emulsion, not the subject of PK parameter estimation. |
| popPK | Narala_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rebamipide, while egg lecithin (egg phospholipids) is used only as an excipient/emulsifier and no PK parameters for the lipid itself are reported. |
| popPK | Narala_2021 | irrelevant | 0 | 0 | The subject drug is iloperidone, and egg lecithin is used only as a formulation excipient, not as the drug under pharmacokinetic study. |
| popPK | Ohhashi_1992 | irrelevant | 0 | 0 | The study focuses on the kinetic characterization of a reconstituted ATPase in liposomes, not the pharmacokinetics of egg phospholipids as a drug. |
| popPK | Pawar_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug Sorafenib, not egg phospholipids, which are only a component of the liposome delivery system. |
| popPK | Pawar_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Axitinib delivered in liposomes, not the pharmacokinetic parameters of egg_phospholipids itself. |
| popPK | Pfefferle_1990 | irrelevant | 0 | 0 | The study focuses on the antifungal properties of asperfuran and mentions egg lecithin only as an inhibitor of chitin synthase, containing no pharmacokinetic parameters for egg phospholipids. |
| popPK | Reichert_2018 | irrelevant | 0 | 0 | The study is a physicochemical investigation of emulsifying properties and interfacial tension, not a pharmacokinetic study of egg phospholipids as a drug. |
| popPK | Shen_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of doxorubicin (a chemotherapeutic agent) delivered via nanoparticles using egg phospholipids as a structural excipient, rather than reporting the PK parameters of egg phospholipids itself. |
| popPK | Song_2004 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of propofol (where egg phospholipids are merely an emulsifier) and does not report PK parameters for egg phospholipids. |
| popPK | Szymczak_2023 | irrelevant | 0 | 0 | The paper is a review on the bioavailability of fisetin, a polyphenol, and does not contain any data or parameters related to egg_phospholipids. |
| popPK | Varshika_2009 | irrelevant | 0 | 0 | The study focuses on the formulation and pharmacodynamic (anti-inflammatory) evaluation of diclofenac, using egg lecithin as an excipient, with no pharmacokinetic data reported for egg phospholipids. |
| popPK | Venkateshwarlu_2010 | irrelevant | 0 | 0 | The paper is a formulation study on docetaxel lipid nanoemulsions where egg phospholipids (lecithin) act as an excipient, not the subject of pharmacokinetic analysis. |
| popPK | Wang_2007 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for flunarizine, not for egg phospholipids, which are only used as a formulation component (egg lecithin). |
| popPK | Zhan_2004 | irrelevant | 0 | 0 | The study investigates the electrochemical properties of dopamine at an interface using egg lecithin as a modifier, not the pharmacokinetics of egg phospholipids. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Begg_phospholipids%5D&amp;body=Drug%3A%20egg_phospholipids%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_egg_phospholipids%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
