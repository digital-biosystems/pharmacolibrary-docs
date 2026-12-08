<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01C&quot;,&quot;href&quot;:&quot;atc/L01C.md&quot;},{&quot;label&quot;:&quot;irinotecan&quot;}]"></div>

# irinotecan

- **generic name:** irinotecan
- **ATC codes:** `L01CE02`, `L01XX19`
- **DrugBank:** [DB00762](https://go.drugbank.com/drugs/DB00762) · **PubChem:** [CID 60838](https://pubchem.ncbi.nlm.nih.gov/compound/60838)
- **molar mass:** 586.678 g/mol (C33H38N4O6) — DrugBank
- **groups:** approved, investigational

## About

Irinotecan is a topoisomerase I inhibitor used to treat various cancers, including colorectal and small cell lung cancer. It is administered intravenously. The drug is widely used and is authorized in the European Union, where it is indicated for pancreatic neoplasms.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q412197](https://www.wikidata.org/wiki/Q412197), [Wikipedia](https://en.wikipedia.org/wiki/Irinotecan?oldid=1383461341) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| irinotecan | parent | 586.678 | C33H38N4O6 | DrugBank | [60838](https://pubchem.ncbi.nlm.nih.gov/compound/60838) | Adiwijaya_2017, Brendel_2021, Minichmayr_2021, Rietveld_2023_PAGE, Rietveld_2024, Shinha_2020, Terranova_2013, Toshimoto_2017, Wilson_2015, Zhu_2023 |
| SN-38 | metabolite | 392.411 | C22H20N2O5 | PubChem | [104842](https://pubchem.ncbi.nlm.nih.gov/compound/104842) | Rietveld_2023_PAGE, Zhu_2023 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_sn38</sub> | [Adiwijaya_2017_nlmixr2lib_liposomal](drugs/drug_irinotecan/Irinotecan_Adiwijaya2017_nlmixr2lib_liposomal.md) | — | nonlinear / manual (no model) | 0 | Adiwijaya BS et al., Population Pharmacokinetics of Liposoma…, Clinical pharmacology and t… (2017) | [10.1002/cpt.720](https://doi.org/10.1002/cpt.720) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ reference](drugs/drug_irinotecan/Irinotecan_Adiwijaya2017_reference.md) | — | parent + metabolite (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_sn38, transit1</sub> | [Brendel_2021_nlmixr2lib_liposomal](drugs/drug_irinotecan/Irinotecan_Brendel2021_nlmixr2lib_liposomal.md) | — | nonlinear / manual (no model) | 0 | Brendel (2021) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_liposomal_diarrhea](drugs/drug_irinotecan/Irinotecan_Brendel2021_nlmixr2lib_liposomal_diarrhea.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_liposomal_diarrhea_sn38](drugs/drug_irinotecan/Irinotecan_Brendel2021_nlmixr2lib_liposomal_diarrhea_sn38.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_liposomal_neutropenia](drugs/drug_irinotecan/Irinotecan_Brendel2021_nlmixr2lib_liposomal_neutropenia.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_liposomal_neutropenia_sn38](drugs/drug_irinotecan/Irinotecan_Brendel2021_nlmixr2lib_liposomal_neutropenia_sn38.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_sn38, peripheral1_sn38, centra…</sub> | [Minichmayr_2021_nlmixr2lib](drugs/drug_irinotecan/Irinotecan_Minichmayr2021_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Minichmayr (2021) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'metabolic rate'…</sub> | [Rietveld_2023_PAGE_reference](drugs/drug_irinotecan/Irinotecan_Rietveld2023_reference.md) | — | parent + metabolite (no model) | 3 | P. C. S. Rietveld et al., Population pharmacokinetics of intraper…, PAGE (2023) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot_ip, depot_ip_sn38, central_sn38</sub> | [Rietveld_2024_nlmixr2lib](drugs/drug_irinotecan/Irinotecan_Rietveld2024_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Rietveld (2024) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_sn38, auc_sn38</sub> | [Shinha_2020_nlmixr2lib_invitro](drugs/drug_irinotecan/Irinotecan_Shinha2020_nlmixr2lib_invitro.md) | — | nonlinear / manual (no model) | 0 | Shinha (2020) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot_drugc2, central_drugc2, peripher…</sub> | [Terranova_2013_nlmixr2lib_drugc2_mouse](drugs/drug_irinotecan/Irinotecan_Terranova2013_nlmixr2lib_drugc2_mouse.md) | — | nonlinear / manual (no model) | 0 | Terranova (2013) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_drugc5, peripheral1_drugc5, ce…</sub> | [↳ nlmixr2lib_drugc5_mouse](drugs/drug_irinotecan/Irinotecan_Terranova2013_nlmixr2lib_drugc5_mouse.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states muscle, skin, adipose, serosa, is_live…</sub> | [Toshimoto_2017_nlmixr2lib_pbpk](drugs/drug_irinotecan/Irinotecan_Toshimoto2017_nlmixr2lib_pbpk.md) | — | nonlinear / manual (no model) | 0 | Toshimoto (2017) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states intIrinotecan, cumSunitinibFrozen, cyc…</sub> | [Wilson_2015_nlmixr2lib_sunitinib_mouse](drugs/drug_irinotecan/Irinotecan_Wilson2015_nlmixr2lib_sunitinib_mouse.md) | — | nonlinear / manual (no model) | 0 | Wilson (2015) | — |
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states tumor_is, tumor_cell, central_sn38, pe…</sub> | [Zhu_2023_nlmixr2lib](drugs/drug_irinotecan/Irinotecan_Zhu2023_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Zhu J et al., Translational Pharmacokinetic/Pharmacod…, Pharmaceutics (2023) | [10.3390/pharmaceutics15092274](https://doi.org/10.3390/pharmaceutics15092274) |
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states tumor_is, tumor_cell, central_sn38, pe…</sub> | [↳ nlmixr2lib_mouse](drugs/drug_irinotecan/Irinotecan_Zhu2023_nlmixr2lib_mouse.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="in vitro" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ reference](drugs/drug_irinotecan/Irinotecan_Zhu2023_reference.md) | — | parent + metabolite (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Friberg_2002_cpt_11](drugs/drug_irinotecan/Irinotecan_Friberg2002_cpt_11.md) | — | 1-compartment (no model) | 1 | Friberg LE et al., Model of chemotherapy-induced myelosupp…, Journal of clinical oncolog… (2002) | [10.1200/JCO.2002.02.140](https://doi.org/10.1200/JCO.2002.02.140) |
| <span class="pk-rf" hidden data-species="unknown" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ dmdc](drugs/drug_irinotecan/Irinotecan_Friberg2002_dmdc.md) | — | 1-compartment (no model) | 1 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Minichmayr_2019_PAGE_ANC](drugs/drug_irinotecan/pd_Minichmayr_2019_PAGE_ANC.md) | neutrophil counts ← SN-38 · direct linear effect | — | Iris K. Minichmayr et al., Impact of genetic variants of UGT1A1 on…, PAGE (2019) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Zhu_2023_PDTO_volume](drugs/drug_irinotecan/pd_Zhu_2023_PDTO_volume.md) | PDTO volume ← SN-38 · direct sigmoid Emax (Hill) effect | — | Zhu J et al., Translational Pharmacokinetic/Pharmacod…, Pharmaceutics (2023) | [10.3390/pharmaceutics15092274](https://doi.org/10.3390/pharmaceutics15092274) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Schwarcz_2024_MTT](drugs/drug_irinotecan/pd_Schwarcz_2024_MTT.md) | cell proliferation ← irinotecan · direct sigmoid Emax (Hill) effect | — | Schwarcz S et al., Cytostatic Bacterial Metabolites Interf…, Molecules (Basel, Switzerla… (2024) | [10.3390/molecules29133073](https://doi.org/10.3390/molecules29133073) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **UGT1A1** | `Q22` · Clearance of SN-38 | metabolism | [Arshad_2018_PAGE](drugs/drug_irinotecan/pgx_Arshad_2018_PAGE_UGT1A1_Q22.md) | Usman Arshad et al., Development of visual predictive checks…, PAGE (2018) | — |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **UGT1A1** | `Q22` · clearance of SN-38 (CL) | metabolism | [Minichmayr_2019_PAGE](drugs/drug_irinotecan/pgx_Minichmayr_2019_PAGE_UGT1A1_Q22.md) | Iris K. Minichmayr et al., Impact of genetic variants of UGT1A1 on…, PAGE (2019) | — |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **UGT1A1** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [Rietveld_2026_PAGE](drugs/drug_irinotecan/pgx_Rietveld_2026_PAGE_UGT1A1_Q100.md) | Pascale Rietveld et al., A physiologically-based pharmacokinetic…, PAGE (2026) | — |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=irinotecan).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate, `ABCC2` substrate, `ABCG2` substrate | DrugBank actor |
| distribution | blood | `ALB` binder/substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate, `ABCC1` substrate, `ABCG2` substrate | DrugBank actor |
| distribution | liver | `SLC22A3` inhibitor | DrugBank actor |
| distribution | lung | `ABCC1` substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate, `SLC22A3` inhibitor | DrugBank actor |
| distribution | skeletal muscle | `SLC22A3` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |
| metabolism | kidney | `CYP3A5` substrate, `UGT1A9` substrate | DrugBank actor |
| metabolism | liver | `CES2` substrate, `CYP3A4` inhibitor/substrate, `CYP3A5` substrate, `CYP3A7` substrate, `SLCO1B1` inhibitor, `UGT1A1` metabolism/substrate, `UGT1A9` substrate | DrugBank actor |
| metabolism | small intestine | `CES2` substrate, `CYP3A4` inhibitor/substrate, `CYP3A5` substrate, `UGT1A1` metabolism/substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` substrate, `ABCC2` substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate, `ABCC2` substrate, `ABCG2` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: TOP1 (inhibitor), TOP1MT (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:17 | 0:02 | 16/4/0 | 2/1/0 | 0/0/3 | 4,025/90 | einfracz / qwen3.8-27b | 16 | 10/6 | 7/1 | 1 |

## Coverage

- **PubMed hits:** 95 matched, 20 returned
- **screened:** 18  ·  **relevant:** 6
- **records:** 20  ·  extracted 0  ·  needs review 16  ·  rejected 4  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Arshad_2018_PAGE | relevant | 6 | 0 | The study describes a pharmacokinetic model for irinotecan (specifically its metabolite SN-38) and discusses a mixture model based on genotype, but the provided evidence is a poster abstract on methodology (Visual Predictive Checks) and does not contain any numeric parameter values for clearance, volume, or rate constants. |
| popPK | Casanova_2023 | irrelevant | 3 | 1 | The study focuses on regorafenib PK; irinotecan is only a co-administered comparator drug for DDI assessment, and specific irinotecan PK values are located in Supplementary Figures not provided. |
| popPK | Chabot_1997_2 | relevant | 4 | 5 | The paper is a review that summarizes quantitative pharmacokinetic parameters (CL, Vss, t1/2) for irinotecan and SN-38 from clinical trials, rather than presenting original population-PK modeling data. |
| popPK | Cohn_2017 | irrelevant | 0 | 0 | The study analyzes the exposure-response relationship of ramucirumab, using irinotecan only as part of the background FOLFIRI chemotherapy regimen without reporting irinotecan PK parameters. |
| popPK | Cui_2024 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for envafolimab, a PD-L1 antibody, not for irinotecan. |
| popPK | Ferrara_2026_PAGE | irrelevant | 2 | 0 | This is a methods paper on LLM-guided model discovery; while it uses irinotecan data as a test case, it does not report primary quantitative PK parameters for irinotecan as the subject of a disposition study, and no specific numeric values (CL, V, etc.) are listed in the evidence. |
| popPK | Friberg_2002_2 | irrelevant | 0 | 0 | The study models pharmacodynamics (myelosuppression) rather than pharmacokinetics, and provides no quantitative PK parameter values for irinotecan. |
| popPK | Gehle_2025 | irrelevant | 0 | 0 | This is an in vitro/in vivo sensitivity study measuring drug efficacy (EC50/tumor response), not a pharmacokinetic study reporting disposition parameters like clearance or volume of distribution for irinotecan. |
| popPK | Goey_2016 | irrelevant | 0 | 0 | The paper is a review focused on belinostat pharmacokinetics and UGT1A1 polymorphisms, with irinotecan mentioned only as a comparator example without original quantitative data. |
| popPK | Goteti_2010 | irrelevant | 2 | 0 | This is a PK/PD modeling study focused on tumor growth dynamics and dose scheduling in mice, using irinotecan as one of two agents, but it does not report quantitative disposition parameters (CL, V, ka, etc.) for irinotecan itself in the provided text. |
| popPK | Hahn_2019 | irrelevant | 2 | 1 | The paper is a narrative review discussing pharmacokinetic models and pharmacogenetics of irinotecan, but the evidence provided consists only of the abstract and metadata, which does not contain original numeric parameter values (CL, V, Q, etc.). |
| popPK | Lévi_2000 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of oxaliplatin, and irinotecan is only mentioned as a co-administered drug with no specific PK parameters reported for it. |
| popPK | Minichmayr_2019_PAGE | relevant | 8 | 1 | The paper uses a population PK model for irinotecan, but specific numeric PK parameter values (CL, V, Q, t1/2) are referenced from external sources or described qualitatively/relatively (e.g., -35.7% covariate effect) without listing the absolute model estimates in the provided text. |
| popPK | Modest_2025 | irrelevant | 0 | 0 | The paper reports patient-reported outcomes (quality of life) in a clinical trial for sotorasib plus panitumumab, with no pharmacokinetic data for irinotecan. |
| popPK | Rietveld_2026_PAGE | relevant | 9 | 2 | The paper reports a quantitative PBPK model for irinotecan, but specific disposition parameters (CL, V, Q) are not explicitly listed as numeric values in the text, only derived exposure metrics (AUC). |
| popPK | Schwarcz_2024 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity assay (IC50/Hill coefficient) in 4T1 breast cancer cells, not a pharmacokinetic study reporting disposition parameters like clearance or volume for irinotecan. |
| popPK | Shankaran_2015_ACoP | irrelevant | 1 | 0 | The study focuses on a mechanism-based model of GI toxicity dynamics rather than drug disposition, and contains no PK parameters (CL, V, etc.). |
| popPK | Toshimoto_2018_PAGE | relevant | 8 | 1 | The paper describes a PBPK model for irinotecan and its metabolite SN-38, but specific quantitative parameter values (CL, V, etc.) are not explicitly listed in the provided text. |
| popPK | Wu_2020 | irrelevant | 2 | 0 | The study uses irinotecan in a mouse model to test combination chemotherapy efficacy and focuses on in vitro Hill coefficients and survival outcomes rather than reporting quantitative PK parameters (CL, V, etc.) for irinotecan. |
| popPK | Yanaihara_2007 | irrelevant | 4 | 0 | The study mentions that amrubicin did not affect irinotecan pharmacokinetics but provides no quantitative PK parameters (CL, V, etc.) in the text. |
| popPK | Zarnoosheh_2024 | irrelevant | 0 | 0 | The paper describes the generation of antibodies and development of an ELISA assay for SN-38, not a pharmacokinetic study with disposition parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Birinotecan%5D&amp;body=Drug%3A%20irinotecan%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_irinotecan%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 08:55 UTC</sub>
