<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D-Tyrosine&quot;}]"></div>

# D-Tyrosine

- **generic name:** D-Tyrosine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03839](https://go.drugbank.com/drugs/DB03839) · **PubChem:** [CID 71098](https://pubchem.ncbi.nlm.nih.gov/compound/71098)
- **molar mass:** 181.1885 g/mol (C9H11NO3) — DrugBank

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
| 2026-12-15 16:09 | 5:52 | 0/0/0 | 0/0/0 | 0/0/0 | 161,665/6,593 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 75 matched, 50 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gonzalez-Iglesias_2015.pdf` | Gonzalez-Iglesias AE et al., Direct stimulatory effects of oxytocin…, Endocrinology (2015) | pd | 4 | [10.1210/en.2014-1543](https://doi.org/10.1210/en.2014-1543) | [25406939](https://www.ncbi.nlm.nih.gov/pubmed/25406939) | metadata signals extractable PD data (EC50) |
| `Janković_2001.pdf` | Janković SM et al., Relaxant effect of oxytocin on isolated…, Croatian medical journal (2001) | pd | 4 |  | [11593499](https://www.ncbi.nlm.nih.gov/pubmed/11593499) | metadata signals extractable PD data (EC50) |
| `Martinez_1994.pdf` | Martinez MC et al., Responses to vasopressin and desmopress…, The Journal of pharmacology… (1994) | pd | 4 |  | [8071854](https://www.ncbi.nlm.nih.gov/pubmed/8071854) | metadata signals extractable PD data (EC50) |
| `Medina_1996.pdf` | Medina P et al., Effects of vasopressin on human renal a…, European journal of clinica… (1996) | pd | 4 | [10.1046/j.1365-2362.1996.2310543.x](https://doi.org/10.1046/j.1365-2362.1996.2310543.x) | [8957201](https://www.ncbi.nlm.nih.gov/pubmed/8957201) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-15 16:09 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akerlund_1999 | irrelevant | 0 | 0 | The paper studies receptor binding and myometrial contractility for oxytocin and vasopressin antagonists, not the pharmacokinetics of d_tyrosine. |
| popPK | Almquist_1989 | irrelevant | 0 | 0 | The paper is a structure-activity relationship study on conotoxin analogs in an in vitro assay, not a pharmacokinetic study of d-tyrosine. |
| popPK | Cantau_1988 | irrelevant | 0 | 0 | The paper studies vasopressin receptor desensitization in WRK1 cells and does not report pharmacokinetic parameters for d_tyrosine. |
| PGx | Coulter_2024 | not_relevant | 0 | 0 | The paper describes a drug delivery system for zidovudine using a D-tyrosine-based hydrogel scaffold, but does not report any pharmacogenomic effects on the PK or PD of d-tyrosine itself. |
| popPK | Gonzalez-Iglesias_2015 | irrelevant | 0 | 0 | The paper studies the effects of oxytocin on rat pituitary cells in vitro and does not involve d-tyrosine pharmacokinetics. |
| popPK | Hadac_1998 | irrelevant | 0 | 0 | The paper describes a receptor binding study for a cholecystokinin analogue and does not report pharmacokinetic parameters for d-tyrosine. |
| popPK | Heyliger_1998 | irrelevant | 0 | 0 | The paper is a pharmacological study of FMRFamide analogs in squid optic lobes and does not involve the drug d_tyrosine or any pharmacokinetic parameters. |
| popPK | Hruby_1980 | irrelevant | 0 | 0 | The paper is a structure-activity relationship study of melanocyte-stimulating hormone analogues, not a pharmacokinetic study of d-tyrosine. |
| popPK | Imura_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the synthetic peptide G4120, not the drug d_tyrosine. |
| popPK | Jacobson_1986 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro receptor binding of adenosine receptor antagonists, with D-tyrosine mentioned only as a structural component for potential radioligands, not as a subject of pharmacokinetic study. |
| popPK | Janković_2001 | irrelevant | 0 | 0 | The study investigates the pharmacological effect of oxytocin on human oviduct smooth muscle and does not report pharmacokinetic parameters for d_tyrosine. |
| popPK | Jin_2017 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro antifungal activity of novel fungicides, with no pharmacokinetic data for d-tyrosine. |
| popPK | Khan_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and antimicrobial/anticancer activity of peptide analogs containing D-Tyrosine, not the pharmacokinetics of the drug d_tyrosine. |
| popPK | Kim_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the radiotracer (68)Ga-NOTA-c(RGDyK), not the drug d_tyrosine. |
| popPK | Klueppelberg_1989 | irrelevant | 0 | 0 | The paper describes the synthesis and characterization of a photoaffinity labeling probe for the CCK receptor, not the pharmacokinetics of d-tyrosine. |
| PGx | Koetsier_2011 | not_relevant | 0 | 0 | The paper describes the enzymatic synthesis of aminoacyl-CoA by a fungal enzyme and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of D-tyrosine in humans. |
| popPK | Le_2024 | irrelevant | 0 | 0 | The study focuses on the antiviral activity of glycyrrhizic acid derivatives against SARS-CoV-2, where D-tyrosine is only a structural component of the synthesized compounds, not a drug subject to pharmacokinetic analysis. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The paper describes a phthalocyanine conjugate containing a d-Tyr residue for photodynamic therapy, not the pharmacokinetics of the drug d_tyrosine. |
| popPK | Liolios_2016 | irrelevant | 0 | 0 | The paper studies bispecific radioligands for prostate cancer imaging, not the pharmacokinetics of the drug d_tyrosine. |
| popPK | Luo_2014 | irrelevant | 0 | 0 | The paper describes the isolation and structural characterization of cyanobacterial lipopeptides, not the pharmacokinetics of d-tyrosine. |
| popPK | Magafa_2019 | irrelevant | 0 | 0 | The paper focuses on the synthesis and in vitro binding/stability of neurotensin analogues, not the pharmacokinetics of d-tyrosine. |
| popPK | Maggi_1994 | irrelevant | 0 | 0 | The paper is an in vitro receptor binding study on oxytocin antagonists, not a pharmacokinetic study of d-tyrosine. |
| popPK | Makrides_2007 | irrelevant | 2 | 0 | The study focuses on the PET tracer D-FET (O-(2-[18F]fluoroethyl)-D-tyrosine), which is a radiolabeled analog, not the drug d_tyrosine itself, and reports transport rate constants (K1, k2) rather than standard PK parameters for the parent drug. |
| popPK | Mann_1986 | irrelevant | 0 | 0 | The paper studies the mechanism of action of vasopressin analogs on water flux in toad urinary bladder, not the pharmacokinetics of d-tyrosine. |
| popPK | Martinez_1994 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of vasopressin on human cerebral arteries in vitro and does not report pharmacokinetic parameters for d-tyrosine. |
| popPK | Medina_1996 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vasopressin on human renal arteries and does not report pharmacokinetic parameters for d-tyrosine. |
| PGx | Moreno-Villegas_2018 | not_relevant | 0 | 0 | The paper studies the pharmacodynamics of a bombesin receptor agonist, not the pharmacokinetics or pharmacodynamics of d-tyrosine itself. |
| popPK | Nishanth_2014 | irrelevant | 0 | 0 | The paper reports on the antibacterial, anticancer, and antioxidant activities of a cyclic dipeptide, not the pharmacokinetics of d-tyrosine. |
| popPK | Noh_2015 | irrelevant | 0 | 0 | The paper describes the anti-inflammatory activity of a cyclic peptide (citrusin XI) in cell lines and does not involve d-tyrosine or any pharmacokinetic parameters. |
| popPK | Orbuch_1993 | irrelevant | 0 | 0 | The paper describes in vitro receptor binding and structure-activity relationships for neuromedin B receptor antagonists, containing no pharmacokinetic data for d-tyrosine. |
| popPK | Osl_2020 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics and biodistribution of radiolabeled CXCR4-targeting peptides (PentixaFor/PentixaTher analogs), not the drug d_tyrosine. |
| popPK | Poschenrieder_2016 | irrelevant | 0 | 0 | The paper investigates the receptor affinity of pentixafor analogs in vitro and does not report pharmacokinetic parameters for d-tyrosine. |
| popPK | Ramos-Álvarez_2014 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on BRS-3 receptor signaling and glucose metabolism, not a pharmacokinetic study of d-tyrosine. |
| popPK | Ring_1997 | irrelevant | 0 | 0 | The paper studies electrophysiological responses to oxytocin and ATP in a cell line, not the pharmacokinetics of d-tyrosine. |
| popPK | Son_1998 | irrelevant | 0 | 0 | The paper investigates vasopressin receptor signaling in cultured neurons and does not report pharmacokinetic parameters for d-tyrosine. |
| popPK | Tsushima_1997 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of an opioid agonist on urine production in rats and does not report pharmacokinetic parameters for d_tyrosine. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The paper describes the design and antifungal activity of novel fungicides, not the pharmacokinetics of d-tyrosine. |
| popPK | Yeung_1996 | irrelevant | 0 | 0 | The paper studies the interaction between endothelin-3 and natriuretic peptide in mouse astrocytes and does not involve d_tyrosine or its pharmacokinetics. |
| popPK | Zhang_2012 | irrelevant | 0 | 0 | The paper studies bombesin conjugates for PET imaging, not the pharmacokinetics of d_tyrosine. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The paper describes the mechanism of action of a cyclic heptapeptide derivative (D-Tyr1-tBuSA) in macrophages and does not report pharmacokinetic parameters for d-tyrosine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bd_tyrosine%5D&amp;body=Drug%3A%20d_tyrosine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_d_tyrosine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
