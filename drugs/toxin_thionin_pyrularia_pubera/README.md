<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Thionin (Pyrularia pubera)&quot;}]"></div>

# Thionin (Pyrularia pubera)

- **generic name:** Thionin (Pyrularia pubera)
- **T3DB:** [T3D3088](http://www.t3db.ca/toxins/T3D3088) · **PubChem:** none

## About

Thionins are small plant proteins that are toxic to animal cells. They are mainly found in seeds where they may act as a defence against consumption by animals.

- **Category:** Protein, Plant Toxin, Natural Toxin
- **Route of exposure:** injestion or dermal contact.
- **Sources and uses:** Thionins are small plant proteins that are toxic to animal cells. They are mainly found in seeds where they may act as a defence against consumption by animals.
- **Mechanism of toxicity:** Thionins are thought to attack the cell membrane and render it permeable. This results in the inhibition of sugar uptake and allows potassium and phosphate ions, proteins, and nucleotides to leak from cells.
- **Health effects:** Thionins are cytotoxic to animal cells.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3088">T3DB T3D3088</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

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
| 2026-12-06 20:22 | 3:38 | 0/0/0 | 0/0/0 | 0/0/0 | 105,192/3,438 | ollama / glm-5.3-flash | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 17 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Barashkova_2021 | irrelevant | 0 | 0 | The paper reports only antifungal/cytotoxic activity assays (MIC, IC50, inhibition zones) for N. sativa thionins; Pyrularia pubera thionin is only mentioned as a comparator in the introduction, with no toxicokinetic parameters. |
| popPK | Chen_1993 | irrelevant | 1 | 1 | In vitro pharmacodynamic study of depolarization in cultured chick myotubes with no toxicokinetic parameters (no half-life, rate constants, clearance, or partition coefficients) for Pyrularia thionin. |
| popPK | Evett_1986 | irrelevant | 1 | 3 | Only an LD50 and cytotoxicity ID50 values are reported — acute toxicity endpoints, not toxicokinetic parameters (no half-life, clearance, rate constants, or disposition model). |
| popPK | Fracki_1992 | irrelevant | 0 | 0 | The paper studies structural/biochemical modification (iodination, NMR spectra) of Pyrularia thionin with no toxicokinetic parameters, half-lives, rate constants, or disposition data. |
| popPK | Franco_2006 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Gao_2021 | irrelevant | 0 | 0 | "Thionin" appears only as a staining reagent for Nissl bodies; no toxicokinetic parameters for thionin_pyrularia_pubera are present. |
| popPK | Garcia_2014 | irrelevant | 0 | 0 | Paper is about thiamine biosynthesis protein THI1 in Arabidopsis, with no toxicokinetic parameters for thionin_pyrularia_pubera. |
| popPK | Lim_2011 | irrelevant | 0 | 0 | Thionin appears only as a Nissl histological stain for brain sections; the paper studies chlorpyrifos and contains no kinetic parameters for thionin from Pyrularia pubera. |
| PGx | MEYER_1961 | not_relevant | 0 | 0 | Paper is about Brucella metabolic characterization; no gene variant effect on thionin PK/PD parameters. |
| popPK | Ma_2010 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Mitra_2008 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Nikte_2020 | irrelevant | 0 | 0 | The paper concerns γ-thionin peptides from Capsicum annuum (a different substance) with cytotoxicity and membrane simulation data, not toxicokinetic parameters; no numeric kinetic values present. |
| popPK | Pelegrini_2005 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Taveira_2016 | irrelevant | 0 | 0 | In vitro antifungal activity study (IC50, permeabilization) of CaThi against Candida yeasts; no toxicokinetic parameters (half-life, clearance, rate constants, partitioning) in any animal or human. |
| popPK | Taveira_2017 | irrelevant | 0 | 0 | The paper is an in vitro antifungal mechanism study of a thionin-like peptide from Capsicum annuum (CaThi) against Fusarium solani, not the substance thionin_pyrularia_pubera, and contains no toxicokinetic parameters. |
| popPK | Vila-Perelló_2005 | irrelevant | 0 | 0 | This is a structural/antimicrobial activity study of thionin from Pyrularia pubera with no toxicokinetic parameters of any kind. |
| popPK | Wen_2026 | irrelevant | 0 | 0 | The subject substance is hesperetin; "thionin" appears only as a histological stain, and no toxicokinetic parameters of any substance are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bthionin_pyrularia_pubera%5D&amp;body=Drug%3A%20thionin_pyrularia_pubera%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_thionin_pyrularia_pubera%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
