<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;TU-100&quot;}]"></div>

# TU-100

- **generic name:** TU-100
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12467](https://go.drugbank.com/drugs/DB12467) · **PubChem:** [CID 72942015](https://pubchem.ncbi.nlm.nih.gov/compound/72942015)
- **molar mass:** 315.328 g/mol (C20H13NO3) — DrugBank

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
| 2026-12-17 04:14 | 16:23 | 0/0/0 | 0/0/0 | 0/0/0 | 882,673/14,453 | einfracz / qwen4.0-35b | 29 | 6/23 | 29/0 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 37 returned
- **screened:** 29  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdelsayed_2026 | irrelevant | 0 | 0 | This is a purely computational (in silico) molecular docking and MD study of p53 mutant stabilizers; no pharmacokinetic parameters, no disposition data, and tu_100 is not studied. |
| popPK | Acosta_2016 | irrelevant | 0 | 0 | This is a pharmacodynamic/clinical efficacy study of TU-100 on rectal sensation in IBS patients; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported, and the paper explicitly states no PK studies of TU-100 exist. |
| popPK | Batra_2026 | irrelevant | 0 | 0 | This paper is about bioengineered PD-L1 siRNA for NSCLC immunotherapy in vitro; it has no pharmacokinetic parameters and tu_100 is not studied. |
| popPK | Chang_2010 | irrelevant | 0 | 0 | This is a reproductive toxicology/antifertility study in rats; "TU" here refers to testosterone undecanoate, not the drug tu_100, and no pharmacokinetic parameters are reported. |
| popPK | Chang_2011 | irrelevant | 0 | 0 | This is a reproductive toxicology/synergistic antifertility study; "TU" here refers to testosterone undecanoate, not the target drug, and no pharmacokinetic parameters are reported. |
| popPK | Cheng_2026 | irrelevant | 0 | 0 | This is a review article on pharmacometrics of antibody-drug conjugates; tu_100 is not mentioned or studied, and no quantitative PK parameter values for tu_100 are present. |
| popPK | Croese_2026 | irrelevant | 0 | 0 | The study drug is IBC-Ab002, an anti-PD-L1 antibody for Alzheimer's disease; tu_100 is not mentioned or studied anywhere in this paper. |
| popPK | Dubey_2026 | irrelevant | 0 | 0 | This paper studies amoxicillin-clavulanic acid pharmacodynamics against E. coli UTI isolates using a hollow-fibre infection model; it contains no population-PK parameters for tu_100 and tu_100 is not the subject drug. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | This is an EFSA Qualified Presumption of Safety (QPS) statement about microbiological agents (bacteria, yeasts, fungi) for food/feed safety; it has nothing to do with pharmacokinetics or any drug called tu_100. |
| popPK | Ergün_2025 | irrelevant | 0 | 0 | This is a biophysics/structural biology study on FRET and ligand binding to human serum albumin; no pharmacokinetic parameters or population-PK modeling for tu_100 are reported. |
| popPK | Esmaeilishirazifard_2026 | irrelevant | 0 | 0 | This paper is about a cell viability assay platform (RealTime-Glo vs CellTiter-Glo) for drug screening in patient-derived tumor xenografts; it contains no pharmacokinetic parameters and no mention of tu_100. |
| popPK | Finogenova_2026 | irrelevant | 0 | 0 | This is a review article about nanoparticle-based radionuclide theranostics (131I, 177Lu, 188Re) with no pharmacokinetic parameters for tu_100; the drug tu_100 is not mentioned or studied here. |
| popPK | Goh_2025 | irrelevant | 0 | 0 | This is a PK-PD modeling study of TB drugs (BDQ, DLM, INH, etc.) using in vitro assays; no pharmacokinetic parameters for tu_100 are reported anywhere in the evidence. |
| popPK | He_2025 | irrelevant | 0 | 0 | This paper studies lidocaine and its metabolites (MEGX, GX) in hepatectomy patients; tu_100 is not mentioned or studied anywhere in the evidence. |
| popPK | Hinostroza_2026 | irrelevant | 0 | 0 | This paper is about quantum-mechanical descriptors for ML property prediction (toxicity, lipophilicity) and has nothing to do with pharmacokinetics or the drug tu_100. |
| popPK | Iturrino_2013 | irrelevant | 0 | 0 | This is a pharmacodynamic/clinical efficacy study of TU-100 (daikenchuto) on GI motility and bowel function; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Jiabin_2026 | irrelevant | 0 | 0 | This is a toxicological/therapeutic study of silymarin-loaded nanocomposites against CCl4-induced toxicity in broiler chicks; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for any drug. |
| popPK | Jimenez_2026 | irrelevant | 0 | 0 | This paper is about neuromorphic hardware (SpiNNaker2) for ultra-large virtual screening of compound libraries; it has nothing to do with pharmacokinetics or the drug tu_100. |
| popPK | Kim_2024 | irrelevant | 0 | 0 | This paper concerns a PK-PD model for CAR mRNA-loaded polymeric nanoparticles for in vivo CAR-T cell therapy; tu_100 is not mentioned or studied anywhere in the paper. |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The paper is about lenacapavir (LEN), an HIV capsid inhibitor, not tu_100; no PK parameters for tu_100 are reported. |
| popPK | Le_2026 | irrelevant | 0 | 0 | This is a computational drug design study targeting TOP2A with xanthone derivatives; no pharmacokinetic parameters (CL, V, Q, ka, half-life) for tu_100 or any drug are reported. |
| popPK | Manabe_2010 | irrelevant | 0 | 0 | This is a clinical efficacy study of TU-100 on GI/colonic transit, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Nobutani_2017 | irrelevant | 0 | 0 | This study examines TU-100's effects on drug-metabolizing enzymes and transporters in mice; it does not report any pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) for TU-100 itself. |
| popPK | Notaro_2025 | irrelevant | 0 | 0 | This is an immunotherapy/gene therapy study on liver metastases in mice; no pharmacokinetic parameters or drug disposition data for tu_100 are reported. |
| popPK | Punyawudho_2025 | irrelevant | 0 | 0 | This paper reports population pharmacokinetics of dolutegravir (DTG), not tu_100; no data on the target drug are present. |
| popPK | Rafsanjani_2026 | irrelevant | 0 | 0 | This paper is about a deep learning/MIL framework for spectral histopathology imaging in colorectal cancer PDX models; it has nothing to do with pharmacokinetics or the drug tu_100. |
| popPK | Rauf_2025 | irrelevant | 0 | 0 | This paper studies β-glucuronidase inhibitory activity of plant-derived compounds from Fernandoa adenophylla using in vitro enzyme assays and molecular docking; tu_100 is not mentioned and no pharmacokinetic parameters are reported. |
| popPK | Sayler_2025 | irrelevant | 1 | 1 | The study concerns 6-mercaptopurine (6-MP) and azathioprine in slc43a3-null mice; "tu_100" does not appear as the subject drug, and no compartmental/population-PK parameters (CL, V, Q, ka) are reported for any relevant drug. |
| popPK | Schulz_2026 | irrelevant | 0 | 0 | This is a medicinal chemistry/structural biology paper on KIT/PDGFRA kinase inhibitors for GIST with IC50 and GR50 values; no pharmacokinetic parameters for tu_100 are reported. |
| popPK | Schäpertöns_2026 | irrelevant | 0 | 0 | This paper is about CHO cell culture feeding strategies and mAb N-glycosylation; it has nothing to do with pharmacokinetics or the drug tu_100. |
| popPK | Tran_2026 | irrelevant | 0 | 0 | This is a population genomics/pangenome study of the Vietnamese population with no pharmacokinetic parameters or drug disposition data for tu_100. |
| popPK | Wu_2024 | irrelevant | 0 | 0 | This paper is about a computational drug design method (TamGen) targeting ClpP protease in tuberculosis; it has nothing to do with pharmacokinetics or the drug tu_100. |
| popPK | Yang_2004 | irrelevant | 0 | 0 | This is a contraceptive efficacy study in rats; "TU" refers to testosterone undecanoate, not the target drug, and no pharmacokinetic parameters are reported. |
| popPK | Ye_2026 | irrelevant | 0 | 0 | This paper studies the association between smoking (cotinine as biomarker) and premature ovarian insufficiency; it contains no pharmacokinetic study of tu_100 and no quantitative disposition parameters. |
| popPK | Yen_2025 | irrelevant | 0 | 0 | This is an epidemiological study of insecticide metabolite exposure and neurocognitive performance in Ecuadorian adolescents; no pharmacokinetic parameters for tu_100 are reported. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The drug studied is esketamine (ESK), not tu_100; no PK parameters for tu_100 are reported anywhere in this paper. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btu_100%5D&amp;body=Drug%3A%20tu_100%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tu_100%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
