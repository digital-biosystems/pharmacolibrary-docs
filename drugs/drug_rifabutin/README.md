<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A02B&quot;,&quot;href&quot;:&quot;atc/A02B.md&quot;},{&quot;label&quot;:&quot;rifabutin&quot;}]"></div>

# rifabutin

- **generic name:** rifabutin
- **ATC codes:** `A02BD16`, `J04AB04`
- **DrugBank:** [DB00615](https://go.drugbank.com/drugs/DB00615) · **PubChem:** [CID 6323490](https://pubchem.ncbi.nlm.nih.gov/compound/6323490)
- **molar mass:** 847.0047 g/mol (C46H62N4O11) — DrugBank
- **groups:** approved, investigational

## About

Rifabutin is a rifamycin antibiotic used to treat tuberculosis and Mycobacterium avium complex infections. It is given orally in capsule forms. It is widely used, listed as an essential medicine, and approved in the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q1135705](https://www.wikidata.org/wiki/Q1135705), [Wikipedia](https://en.wikipedia.org/wiki/Rifabutin?oldid=1369532616) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| rifabutin | parent | 847.005 | C46H62N4O11 | DrugBank | [6323490](https://pubchem.ncbi.nlm.nih.gov/compound/6323490) | Chang_2023_2, Gatti_1998, Hennig_2016_2, Semere_2024 |
| 25-desacetyl-rifabutin | metabolite | — (mass units only) | — | — | — | — |
| 25-O-desacetyl rifabutin | metabolite | — (mass units only) | — | — | — | — |
| des-rifabutin | metabolite | 805 | — | the paper | — | Semere_2024 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">mouse</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: time-varying parameters: CL (cl)</sub> | [Chang_2023_2_nlmixr2lib_mouse](drugs/drug_rifabutin/Rifabutin_Chang2023v2_nlmixr2lib_mouse.md) | — | nonlinear / manual (no model) | 0 | Chang YS et al., Using Dynamic Oral Dosing of Rifapentin…, Antimicrobial agents and ch… (2023) | [10.1128/aac.00481-23](https://doi.org/10.1128/aac.00481-23) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q27, Q63, Q64 — no SI value to buil…</sub> | [Gatti_1998_reference](drugs/drug_rifabutin/Rifabutin_Gatti1998_reference.md) | — | 2-compartment (no model) | 5 | Gatti G et al., Population pharmacokinetics of rifabuti…, Antimicrobial agents and ch… (1998) | [10.1128/AAC.42.8.2017](https://doi.org/10.1128/AAC.42.8.2017) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_desacetylrbn, peripheral1_desa…</sub> | [Hennig_2016_2_nlmixr2lib](drugs/drug_rifabutin/Rifabutin_Hennig2016v2_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Hennig S et al., Effect of SLCO1B1 Polymorphisms on Rifa…, Antimicrobial agents and ch… (2016) | [10.1128/AAC.01195-15](https://doi.org/10.1128/AAC.01195-15) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_desacetylrbn, peripheral1_desa…</sub> | [Semere_2024_nlmixr2lib](drugs/drug_rifabutin/Rifabutin_Semere2024_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Semere Gebreyesus M et al., Population pharmacokinetics of rifabuti…, Antimicrobial agents and ch… (2024) | [10.1128/aac.00354-24](https://doi.org/10.1128/aac.00354-24) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [↳ reference](drugs/drug_rifabutin/Rifabutin_Semere2024_reference.md) | — | parent + metabolite (no model) | 1 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Hennig_2016_reference](drugs/drug_rifabutin/Rifabutin_Hennig2016_reference.md) | — | parent + metabolite (no model) | 0 | Hennig S et al., Population pharmacokinetic drug-drug in…, The Journal of antimicrobia… (2016) | [10.1093/jac/dkv470](https://doi.org/10.1093/jac/dkv470) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Li_1996_reference](drugs/drug_rifabutin/Rifabutin_Li1996_reference.md) | — | 1-compartment (no model) | 0 | Li RC et al., A model based assessment of redistribut…, Biopharmaceutics & drug dis… (1996) | [10.1002/(SICI)1099-081X(199604)17:3&lt;223::AID-BDD954&gt;3.0.CO;2-S](https://doi.org/10.1002/(SICI)1099-081X(199604)17:3&lt;223::AID-BDD954&gt;3.0.CO;2-S) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [SemereGebreyesus_2023_PAGE_reference](drugs/drug_rifabutin/Rifabutin_SemereGebreyesus2023_reference.md) | — | parent + metabolite (no model) | 0 | Manna Semere Gebreyesus et al., Population pharmacokinetics of rifabuti…, PAGE (2023) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">mouse</span> | [Chang_2023_CFU_lung](drugs/drug_rifabutin/pd_Chang_2023_CFU_lung.md) | M. tuberculosis lung burden ← rifabutin · direct linear effect | — | Chang YS et al., Using dynamic oral dosing of rifapentin…, bioRxiv : the preprint serv… (2023) | [10.1101/2023.04.12.536604](https://doi.org/10.1101/2023.04.12.536604) |
| <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">mouse</span> | [Chang_2023_2_CFU_lung](drugs/drug_rifabutin/pd_Chang_2023_2_CFU_lung.md) | M. tuberculosis lung burden ← rifabutin · direct linear effect | — | Chang YS et al., Using Dynamic Oral Dosing of Rifapentin…, Antimicrobial agents and ch… (2023) | [10.1128/aac.00481-23](https://doi.org/10.1128/aac.00481-23) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Nilles_2023_ABCB1_mRNA](drugs/drug_rifabutin/pd_Nilles_2023_ABCB1_mRNA.md) | ABCB1 mRNA expression ← rifabutin · stimulation effect | — | Nilles J et al., Comprehensive in vitro analysis evaluat…, Archives of toxicology (2023) | [10.1007/s00204-023-03531-2](https://doi.org/10.1007/s00204-023-03531-2) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Nilles_2023_CYP3A4_activity](drugs/drug_rifabutin/pd_Nilles_2023_CYP3A4_activity.md) | CYP3A4 activity ← rifabutin · stimulation effect | — | Nilles J et al., Comprehensive in vitro analysis evaluat…, Archives of toxicology (2023) | [10.1007/s00204-023-03531-2](https://doi.org/10.1007/s00204-023-03531-2) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Nilles_2023_CYP3A4_inhibition](drugs/drug_rifabutin/pd_Nilles_2023_CYP3A4_inhibition.md) | CYP3A4 inhibition ← rifabutin · direct sigmoid Emax (Hill) effect | — | Nilles J et al., Comprehensive in vitro analysis evaluat…, Archives of toxicology (2023) | [10.1007/s00204-023-03531-2](https://doi.org/10.1007/s00204-023-03531-2) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Nilles_2023_CYP3A4_mRNA](drugs/drug_rifabutin/pd_Nilles_2023_CYP3A4_mRNA.md) | CYP3A4 mRNA expression ← rifabutin · stimulation effect | — | Nilles J et al., Comprehensive in vitro analysis evaluat…, Archives of toxicology (2023) | [10.1007/s00204-023-03531-2](https://doi.org/10.1007/s00204-023-03531-2) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Nilles_2023_PXR](drugs/drug_rifabutin/pd_Nilles_2023_PXR.md) | PXR activity ← rifabutin · direct sigmoid Emax (Hill) effect | — | Nilles J et al., Comprehensive in vitro analysis evaluat…, Archives of toxicology (2023) | [10.1007/s00204-023-03531-2](https://doi.org/10.1007/s00204-023-03531-2) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Nilles_2023_Pgp_activity](drugs/drug_rifabutin/pd_Nilles_2023_Pgp_activity.md) | Pgp activity ← rifabutin · direct sigmoid Emax (Hill) effect | — | Nilles J et al., Comprehensive in vitro analysis evaluat…, Archives of toxicology (2023) | [10.1007/s00204-023-03531-2](https://doi.org/10.1007/s00204-023-03531-2) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Nilles_2023_Pgp_inhibition](drugs/drug_rifabutin/pd_Nilles_2023_Pgp_inhibition.md) | Pgp inhibition ← rifabutin · direct sigmoid Emax (Hill) effect | — | Nilles J et al., Comprehensive in vitro analysis evaluat…, Archives of toxicology (2023) | [10.1007/s00204-023-03531-2](https://doi.org/10.1007/s00204-023-03531-2) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=rifabutin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inducer | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inducer | DrugBank actor |
| distribution | placenta | `ABCB1` inducer | DrugBank actor |
| distribution | testis | `ABCB1` inducer | DrugBank actor |
| metabolism | liver | `CYP2B6` inducer, `CYP2C19` inducer, `CYP2C8` inducer, `CYP2C9` inducer, `CYP3A4` inducer/substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inducer/substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inducer | DrugBank actor |
| excretion | liver | `ABCB1` inducer | DrugBank actor |

<sub>Actors without a tissue in the table: HSP90AA1 (other/unknown), HSP90B1 (other/unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 12:42 | 0:00 | 5/3/0 | 9/0/0 | 0/0/0 | 2,049/72 | einfracz / qwen3.8-27b | 31 | 4/31 | 31/0 | 0 |

## Coverage

- **PubMed hits:** 259 matched, 104 returned
- **screened:** 7  ·  **relevant:** 6
- **records:** 8  ·  extracted 0  ·  needs review 5  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_17 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bustamante_2019.pdf` | Bustamante C et al., Repurposing of known drugs for leishman…, Journal of computer-aided m… (2019) | pd | 5 | [10.1007/s10822-019-00230-y](https://doi.org/10.1007/s10822-019-00230-y) | [31612362](https://www.ncbi.nlm.nih.gov/pubmed/31612362) | metadata signals extractable PD data (EC50) |
| `Hong_2024.pdf` | Hong E et al., Preliminary evidence for sustained effi…, Journal of cystic fibrosis… (2024) | pd | 5 | [10.1016/j.jcf.2023.11.015](https://doi.org/10.1016/j.jcf.2023.11.015) | [38036321](https://www.ncbi.nlm.nih.gov/pubmed/38036321) | metadata signals extractable PD data (EC50) |
| `Kendall_2021.pdf` | Kendall MA et al., Safety and Pharmacokinetics of Double-D…, Clinical infectious disease… (2021) | pd | 5 | [10.1093/cid/ciab097](https://doi.org/10.1093/cid/ciab097) | [34398956](https://www.ncbi.nlm.nih.gov/pubmed/34398956) | metadata signals extractable PD data (PK/PD) |
| `Cao_2017.pdf` | Cao L et al., Inhibitory Effects of Selected Antitube…, Drug metabolism and disposi… (2017) | pd | 4 | [10.1124/dmd.117.076034](https://doi.org/10.1124/dmd.117.076034) | [28663285](https://www.ncbi.nlm.nih.gov/pubmed/28663285) | metadata signals extractable PD data (IC50) |
| `Nilles_2024.pdf` | Nilles J et al., Lack of CYP3A4 protein induction despit…, Archives of toxicology (2024) | pd | 4 | [10.1007/s00204-024-03763-w](https://doi.org/10.1007/s00204-024-03763-w) | [38713375](https://www.ncbi.nlm.nih.gov/pubmed/38713375) | metadata signals extractable PD data (IC50) |
| `Amorim_2025.pdf` | Amorim G et al., Pharmacogenetics of tuberculosis treatm…, Pharmacogenetics and genomi… (2025) | pgx | 8 | [10.1097/FPC.0000000000000552](https://doi.org/10.1097/FPC.0000000000000552) | [39470346](https://www.ncbi.nlm.nih.gov/pubmed/39470346) | metadata signals extractable PGX data (NAT2, PK/PD-context) |
| `Boyle_2019.pdf` | Boyle A et al., Clinical Pharmacodynamics, Pharmacokine…, Clinical pharmacokinetics (2019) | pgx | 8 | [10.1007/s40262-019-00806-9](https://doi.org/10.1007/s40262-019-00806-9) | [31388941](https://www.ncbi.nlm.nih.gov/pubmed/31388941) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |
| `Van_2021.pdf` | Van Daele R et al., Concomitant use of isavuconazole and CY…, Mycoses (2021) | pgx | 8 | [10.1111/myc.13300](https://doi.org/10.1111/myc.13300) | [33963620](https://www.ncbi.nlm.nih.gov/pubmed/33963620) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Ford_2008.pdf` | Ford SL et al., Pharmacokinetic interaction between fos…, Antimicrobial agents and ch… (2008) | pgx | 7 | [10.1128/AAC.00724-07](https://doi.org/10.1128/AAC.00724-07) | [18056271](https://www.ncbi.nlm.nih.gov/pubmed/18056271) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Gerber_2004.pdf` | Gerber JG et al., Stereoselective metabolism of methadone…, Chirality (2004) | pgx | 7 | [10.1002/chir.10303](https://doi.org/10.1002/chir.10303) | [14628297](https://www.ncbi.nlm.nih.gov/pubmed/14628297) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Gillum_1993.pdf` | Gillum JG et al., Pharmacokinetic drug interactions with…, Clinical pharmacokinetics (1993) | pgx | 7 | [10.2165/00003088-199325060-00005](https://doi.org/10.2165/00003088-199325060-00005) | [8119047](https://www.ncbi.nlm.nih.gov/pubmed/8119047) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Gillum_1996.pdf` | Gillum JG et al., Induction of theophylline clearance by…, Antimicrobial agents and ch… (1996) | pgx | 7 | [10.1128/AAC.40.8.1866](https://doi.org/10.1128/AAC.40.8.1866) | [8843295](https://www.ncbi.nlm.nih.gov/pubmed/8843295) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Ren_2025.pdf` | Ren J et al., Optimizing Zanubrutinib Dosing in Patie…, Journal of clinical pharmac… (2025) | pgx | 7 | [10.1002/jcph.70042](https://doi.org/10.1002/jcph.70042) | [40304686](https://www.ncbi.nlm.nih.gov/pubmed/40304686) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Sanders_2026.pdf` | Sanders M et al., Evaluation of the drug interaction betw…, Journal of cystic fibrosis… (2026) | pgx | 7 | [10.1016/j.jcf.2025.09.002](https://doi.org/10.1016/j.jcf.2025.09.002) | [40957819](https://www.ncbi.nlm.nih.gov/pubmed/40957819) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |
| `Vourvahis_2012.pdf` | Vourvahis M et al., Effect of rifampin and rifabutin on the…, Antimicrobial agents and ch… (2012) | pgx | 7 | [10.1128/AAC.06282-11](https://doi.org/10.1128/AAC.06282-11) | [22644026](https://www.ncbi.nlm.nih.gov/pubmed/22644026) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Yee_2021.pdf` | Yee KL et al., Physiologically Based Pharmacokinetic M…, Journal of clinical pharmac… (2021) | pgx | 7 | [10.1002/jcph.1747](https://doi.org/10.1002/jcph.1747) | [32989795](https://www.ncbi.nlm.nih.gov/pubmed/32989795) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `von_1995.pdf` | von Rosensteil NA et al., Macrolide antibacterials. Drug interact…, Drug safety (1995) | pgx | 7 | [10.2165/00002018-199513020-00005](https://doi.org/10.2165/00002018-199513020-00005) | [7576262](https://www.ncbi.nlm.nih.gov/pubmed/7576262) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-07 12:42 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PD | Albengres_1998 | not_relevant | 0 | 0 | The text is a review of drug interactions involving systemic antifungals and mentions rifabutin only as a substrate for azole antifungals, providing no pharmacodynamic or exposure-response data. |
| popPK | Alotaiq_2024 | irrelevant | 0 | 0 | The paper is a systematic review of virtual bioequivalence and PBPK modeling methods, with no specific quantitative pharmacokinetic parameters reported for rifabutin. |
| PD | Alotaiq_2024 | not_relevant | 0 | 0 | The paper is a systematic review of virtual bioequivalence methods and does not report specific pharmacodynamic or exposure-response data for rifabutin. |
| PGx | Amorim_2023 | not_relevant | 0 | 0 | The study reports associations between genetic variants and clinical outcomes (adverse events, treatment failure) rather than specific pharmacokinetic or pharmacodynamic parameters of rifabutin. |
| PGx | Amorim_2025 | not_relevant | 2 | 0 | The study reports associations between genetic variants and clinical outcomes (adverse events, treatment failure) rather than specific pharmacokinetic or pharmacodynamic parameters of rifabutin. |
| PGx | Arora_2025 | not_relevant | 0 | 0 | The paper reports drug-drug interactions (bictegravir with rifabutin) but does not report pharmacogenomic effects (gene variants) on PK/PD parameters. |
| PD | Aziz_2017 | not_relevant | 3 | 2 | The paper reports MICs (minimum inhibitory concentrations) and qualitative growth inhibition data, but does not provide a continuous concentration-effect curve, Emax/EC50 parameters, or a PK/PD model fit required for extractable pharmacodynamic relationships. |
| PD | Barditch-Crovo_1999 | not_relevant | 2 | 1 | The study reports PK changes (AUC) and qualitative PD outcomes (ovulation status, FSH levels) but does not provide a concentration-effect model or numeric PD parameters (e.g., Emax, EC50) for rifabutin. |
| popPK | Bentley_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of posaconazole, not rifabutin (which is only mentioned as a potential interacting drug). |
| PD | Bentley_2021 | not_relevant | 0 | 0 | The paper reports population pharmacokinetics (PK) and dose simulations for posaconazole, but contains no pharmacodynamic (PD) or exposure-response analysis for rifabutin or any other drug. |
| PGx | Bettonte_2023 | not_relevant | 0 | 0 | The paper reports on drug-drug interactions (enzyme induction) using PBPK modeling, not pharmacogenomic effects of gene variants on rifabutin PK/PD. |
| popPK | Bettonte_2023_PAGE | irrelevant | 1 | 0 | The paper is a PBPK simulation of enzyme induction kinetics, not a study reporting quantitative disposition parameters (CL, V, etc.) for rifabutin. |
| popPK | Boulanger_2009 | relevant | 10 | 2 | The study reports population pharmacokinetic parameters for rifabutin in humans, but the specific numeric values are not present in the provided abstract text. |
| PGx | Boyle_2019 | not_relevant | 0 | 0 | The paper discusses the pharmacokinetics of doravirine and its interaction with rifabutin, but does not report pharmacogenomic effects on rifabutin's PK or PD parameters. |
| popPK | Bustamante_2019 | irrelevant | 0 | 0 | no_text gate: only 140 chars of text extracted (&lt; 400) |
| PD | Bustamante_2019 | not_relevant | 0 | 0 | The paper focuses on bioinformatic predictions and in vitro validations for leishmaniasis, with no mention of rifabutin or any pharmacodynamic modeling. |
| popPK | CRyPTIC_2024 | irrelevant | 0 | 0 | The paper is a study on genetic determinants of antibiotic resistance (MICs) in Mycobacterium tuberculosis, not a pharmacokinetic study of rifabutin. |
| PD | CRyPTIC_2024 | not_relevant | 0 | 0 | The paper analyzes the genetic determinants of antibiotic resistance (MIC) in Mycobacterium tuberculosis, not the pharmacodynamic (exposure-response) relationship of rifabutin in a host or biological system. |
| popPK | Calderin_2026 | relevant | 8 | 2 | The study reports a population PK model for rifabutin in rabbits, but the specific numeric disposition parameters (CL, V, etc.) are located in Supplementary Table S2 and Figures S1-S8, which are not included in the provided evidence. |
| PD | Calderin_2026 | not_relevant | 0 | 0 | The paper reports pharmacokinetic (PK) parameters (penetration ratios, half-lives) but does not report any pharmacodynamic (PD) or exposure-response relationship (e.g., Emax, EC50, effect vs. concentration). |
| PGx | Cao_2017 | not_relevant | 0 | 0 | The paper reports in vitro enzyme inhibition by rifabutin, not the effect of a gene variant on rifabutin's PK or PD parameters. |
| popPK | Chapagain_2022 | irrelevant | 0 | 0 | The study focuses on omadacycline pharmacokinetics and efficacy in a hollow fiber system, with rifabutin serving only as a comparator drug in the standard of care regimen without original PK parameter estimation for rifabutin. |
| PD | Crabol_2016 | not_relevant | 2 | 0 | The text is a narrative review summarizing general properties and clinical benefits without providing specific numeric PD parameters or extractable concentration-effect curves. |
| popPK | Cvetkovic_2003 | irrelevant | 0 | 0 | The paper is a review of lopinavir/ritonavir and only mentions rifabutin in the context of drug interactions requiring dosage adjustment, without providing any pharmacokinetic parameters for rifabutin. |
| PD | Cvetkovic_2003 | not_relevant | 0 | 0 | The paper is a review of lopinavir/ritonavir and does not report any pharmacodynamic or exposure-response data for rifabutin. |
| PGx | Dartois_2025 | not_relevant | 0 | 0 | The paper describes the development of new rifamycin analogs and their PK/PD profiles in mice, but does not report any pharmacogenomic effects (gene variants) on rifabutin. |
| PGx | Decker_1998 | not_relevant | 0 | 0 | The paper investigates the metabolism of amprenavir and CYP3A4 inhibition, not the pharmacokinetics or pharmacodynamics of rifabutin. |
| popPK | Deshpande_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of benzylpenicillin, with rifabutin mentioned only as a comparator drug in previous studies. |
| PD | Deshpande_2024 | not_relevant | 2 | 1 | The paper focuses on the PD of benzylpenicillin; rifabutin is only mentioned as a comparator in the abstract, and no numeric PD parameters or exposure-response data for rifabutin are provided in the text. |
| popPK | Ding_2022 | irrelevant | 0 | 0 | The paper is a review of population pharmacokinetic models for posaconazole, not rifabutin. |
| PD | Ding_2022 | not_relevant | 0 | 0 | The paper is a review of population pharmacokinetic (PopPK) models for posaconazole, not rifabutin, and contains no pharmacodynamic (PD) or exposure-response analysis. |
| PGx | Ford_2008 | not_relevant | 0 | 0 | The study investigates a drug-drug interaction (fosamprenavir-ritonavir and rifabutin) in healthy subjects, not a pharmacogenomic effect based on gene variants or genotypes. |
| PGx | George_2026 | not_relevant | 0 | 0 | The paper investigates the structural modifications of rifabutin analogs and their effect on PXR binding and CYP3A4 induction, but it does not report on the impact of human gene variants or genotypes on the pharmacokinetic or pharmacodynamic parameters of rifabutin. |
| PGx | Gerber_2004 | not_relevant | 0 | 0 | The paper focuses on the pharmacogenomics of methadone metabolism, not rifabutin. |
| PGx | Ghannad_2019 | not_relevant | 0 | 0 | The study investigates a drug-drug interaction (rifabutin effect on maraviroc PK) in healthy subjects and does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| PGx | Gillum_1993 | not_relevant | 0 | 0 | The paper discusses general pharmacokinetic drug interactions and CYP450 induction by rifabutin, but does not report any pharmacogenomic effects (gene variants) on its PK or PD parameters. |
| PGx | Gillum_1996 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (induction of theophylline clearance by rifabutin) in a general population, not the effect of a specific gene variant or genotype on rifabutin's PK/PD. |
| popPK | Goutelle_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for rifampicin (RIF) and its metabolite 25-deacetylrifampicin, not rifabutin. |
| PD | Goutelle_2025 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic (PK) model for rifampicin and its metabolite, including auto-induction, but does not model or report any pharmacodynamic (PD) or exposure-response relationship (e.g., efficacy, biomarkers, or concentration-effect curves). |
| popPK | GrañanaCastillo_2022_PAGE | irrelevant | 1 | 0 | Rifabutin is a perpetrator/comparator drug in a PBPK model primarily focused on the pharmacokinetics of cabotegravir and rilpivirine, and specific quantitative PK parameters (CL, V, etc.) for rifabutin itself are not provided in the evidence. |
| PD | Grewal_2018 | not_relevant | 3 | 2 | The paper reports PK parameters and PK/PD indices (Cmax/MIC, AUC/MIC) but does not provide a concentration-effect curve, Emax, EC50, or other numeric PD parameters describing the dose-response relationship. |
| popPK | Hennig_2016_2 | relevant | 10 | 0 | The study reports a population PK model for rifabutin, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Ho_2022 | irrelevant | 0 | 0 | The paper is a systematic review of antibiotic resistance rates in H. pylori, not a pharmacokinetic study of rifabutin. |
| popPK | Hong_2024 | irrelevant | 0 | 0 | no_text gate: only 111 chars of text extracted (&lt; 400) |
| PD | Hong_2024 | not_relevant | 0 | 0 | The paper discusses the clinical efficacy of CFTR modulators with rifabutin but does not report any pharmacokinetic or pharmacodynamic modeling, concentration-effect data, or numeric PD parameters for rifabutin. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for utreloxastat, not rifabutin. |
| PD | Hu_2026 | not_relevant | 0 | 0 | The paper focuses exclusively on population pharmacokinetic (PopPK) modeling of time-varying clearance for utreloxastat and does not report any pharmacodynamic (PD) or exposure-response relationships. |
| PGx | Iatsimirskaia_1997 | not_relevant | 0 | 0 | The study investigates in vitro metabolism and drug-drug interactions using pooled human microsomes, but does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Ignatius_2021 | irrelevant | 1 | 0 | The study focuses on the pharmacokinetics of pretomanid, with rifabutin serving only as a co-administered drug/comparator, and no quantitative PK parameters for rifabutin itself are reported. |
| PGx | Imperiale_2014 | not_relevant | 0 | 0 | The paper investigates cross-resistance of Mycobacterium tuberculosis to rifabutin and other drugs, not the effect of human gene variants on the pharmacokinetics or pharmacodynamics of rifabutin. |
| popPK | Iskandar_2025 | irrelevant | 0 | 0 | The study is a computational drug repurposing study targeting Ag85 proteins and does not report pharmacokinetic parameters for rifabutin. |
| PD | Iskandar_2025 | not_relevant | 0 | 0 | The paper is a computational study on drug repurposing for tuberculosis targeting Ag85 proteins and does not involve rifabutin or report any pharmacodynamic or exposure-response data. |
| PGx | Katoh_2005 | not_relevant | 0 | 0 | The study investigates the induction of CYP3A4 by rifabutin in a chimeric mouse model, not the effect of a human gene variant on rifabutin's PK or PD parameters. |
| popPK | Kawuma_2021_PAGE | irrelevant | 0 | 0 | The study models the pharmacokinetics of dolutegravir (DTG), with rifabutin serving only as a co-administered covariate/modifier, not the subject drug. |
| popPK | Kawuma_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dolutegravir, with rifampicin (not rifabutin) as the interacting drug. |
| PD | Kawuma_2022 | not_relevant | 0 | 0 | The paper focuses on the population pharmacokinetics of dolutegravir and its interaction with rifampicin, providing no pharmacodynamic or exposure-response analysis for rifabutin. |
| popPK | Kawuma_2023 | irrelevant | 1 | 0 | The study models the pharmacokinetics of dolutegravir (the subject drug) in the presence of rifabutin (the interacting agent), not the pharmacokinetics of rifabutin itself. |
| PD | Kawuma_2023 | not_relevant | 1 | 0 | The paper focuses on the population pharmacokinetics of dolutegravir and its interaction with rifabutin, using static IC90/EC90 values for dolutegravir for simulation, but does not report a pharmacodynamic model or exposure-response relationship for rifabutin itself. |
| PD | Kendall_2021 | not_relevant | 1 | 0 | The paper reports PK parameters (AUC, Ctrough) and clinical outcomes (HIV suppression rates) but does not provide a concentration-effect analysis, dose-response curve, or numeric PD parameters (e.g., EC50, Emax) for rifabutin. |
| popPK | Kilford_2025_PAGE | irrelevant | 1 | 0 | Rifabutin is used only as a moderate CYP3A4 inducer modulator in a network PBPK study, and no specific quantitative PK parameter values for rifabutin are reported in the evidence. |
| PGx | Kilford_2025_PAGE | not_relevant | 0 | 0 | The paper describes the development of network-based PBPK models for drug-drug interactions and does not report any pharmacogenomic effects on rifabutin's pharmacokinetic or pharmacodynamic parameters. |
| PD | Kurbatova_2025 | not_relevant | 0 | 0 | The paper is a study design protocol for a clinical trial and does not report any results, data, or pharmacodynamic parameters. |
| popPK | Kurosawa_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of bedaquiline and clarithromycin, with no data or parameters reported for rifabutin. |
| PD | Kurosawa_2021 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic (PK) analysis of bedaquiline and clarithromycin, focusing on drug-drug interactions and dose selection based on exposure, but it does not report any pharmacodynamic (PD) or exposure-response relationship for rifabutin (or any other drug). |
| PD | LeBel_1998 | not_relevant | 2 | 1 | The study reports qualitative changes in PD markers (FSH, LH, spotting) and PK parameters (AUC, Cmax) but does not provide a concentration-effect model or numeric PD parameters (e.g., EC50, Emax) for rifabutin. |
| popPK | Mirochnick_2001 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dapsone, not rifabutin, which is only mentioned as a concomitant medication affecting dapsone clearance. |
| PGx | Moultrie_2015 | not_relevant | 0 | 0 | The study evaluates pharmacokinetics in a pediatric population without reporting any gene variants or genotypes. |
| PGx | Nilles_2023 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions (CYP3A4/P-gp induction/inhibition) in vitro but does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Osipova_2023 | relevant | 9 | 4 | The study reports quantitative PK parameters (Cmax, AUC, Vobs) and compartmental model fits for rifabutin in rats and rabbits, but specific clearance (CL) and volume (V) values are likely in tables or figures not fully detailed in the text. |
| PD | Osipova_2023 | not_relevant | 0 | 0 | The paper focuses on pharmacokinetic (PK) bioequivalence and biodistribution modeling of rifabutin nanoparticles, reporting no pharmacodynamic (PD) or exposure-response data. |
| PD | Patil_2018 | not_relevant | 3 | 3 | The paper reports a single in vitro IC50 value (25 µM) for rifabutin inhibiting PD1-PDL1 interaction, which is a static potency metric rather than a dynamic pharmacodynamic (exposure-response) or dose-response curve analysis with derivable PD parameters like Emax or slope. |
| popPK | Rawizza_2021 | relevant | 4 | 8 | The study reports non-compartmental PK parameters (AUC, Cmax, Tmax) for rifabutin in children, but lacks compartmental model parameters (CL, V, ka) required for population PK extraction. |
| PGx | Reinach_1999 | not_relevant | 0 | 0 | The study investigates the in vitro enzyme induction potential of rifabutin in human hepatocytes but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| PGx | Ren_2025 | not_relevant | 0 | 0 | The paper focuses on zanubrutinib PK/PD modeling and mentions rifabutin only as a CYP3A4 inducer for drug-drug interaction context, without reporting any pharmacogenomic effects on rifabutin. |
| popPK | Sanders_2026 | irrelevant | 0 | 0 | no_text gate: only 95 chars of text extracted (&lt; 400) |
| PD | Sanders_2026 | not_relevant | 0 | 0 | The paper evaluates a drug-drug interaction (PK interaction) between rifabutin and ETI, reporting PK parameter changes (AUC, Cmax) but does not report a pharmacodynamic (exposure-response or dose-response) relationship or numeric PD parameters for rifabutin. |
| PGx | Sanders_2026 | not_relevant | 0 | 0 | The paper evaluates a drug-drug interaction (rifabutin and ETI), not a pharmacogenomic effect (gene variant/genotype) on PK/PD parameters. |
| PGx | SemereGebreyesus_2023_PAGE | not_relevant | 0 | 0 | The study focuses on the pharmacokinetic impact of a drug-drug interaction (Lopinavir/Ritonavir) on Rifabutin, rather than the influence of genetic variants or genotypes. |
| PD | Semere_2024 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic (PK) model for rifabutin and its metabolite, including dose optimization via simulation, but it does not include a pharmacodynamic (PD) model or report any exposure-response or dose-response parameters (e.g., Emax, EC50) for efficacy or toxicity. |
| PGx | Shehu_2021 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions and receptor mechanisms (PXR/CAR) affecting cobicistat hepatotoxicity, not the effect of a specific gene variant on rifabutin PK/PD. |
| popPK | Shivarov_2026 | irrelevant | 0 | 0 | The study is a FAERS pharmacovigilance analysis of ibrutinib and does not report pharmacokinetic parameters for rifabutin. |
| PD | Shivarov_2026 | not_relevant | 0 | 0 | The paper is a pharmacovigilance analysis of FAERS data for ibrutinib and does not report any pharmacodynamic or exposure-response parameters for rifabutin. |
| popPK | Theile_2023 | irrelevant | 0 | 0 | no_text gate: only 175 chars of text extracted (&lt; 400) |
| popPK | Thoueille_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tenofovir and tenofovir alafenamide, not rifabutin. |
| PD | Thoueille_2023 | not_relevant | 0 | 0 | The paper focuses exclusively on the population pharmacokinetics (PK) of tenofovir and tenofovir alafenamide, with no analysis of pharmacodynamic (PD) or exposure-response relationships for rifabutin or any other drug. |
| PD | Tripathi_2014 | not_relevant | 0 | 0 | The paper is an in-silico molecular docking and dynamics study comparing phytochemicals to rifabutin; it does not report any experimental pharmacodynamic data, exposure-response relationships, or numeric PD parameters for rifabutin. |
| PGx | Van_2021 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on the PK of isavuconazole, not rifabutin. |
| PGx | Vourvahis_2012 | not_relevant | 0 | 0 | The paper reports drug-drug interactions (DDIs) between lersivirine and rifabutin/rifampin, not pharmacogenomic effects (gene variants) on PK/PD parameters. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for delamanid, not rifabutin (which is only mentioned as a concomitant CYP3A4 inducer). |
| PD | Wang_2020 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic (PopPK) analysis of delamanid, not rifabutin, and contains no pharmacodynamic or exposure-response modeling. |
| PD | Wang_2025 | not_relevant | 1 | 0 | The paper focuses on the antibacterial activity of sudapyridine (WX-081) and its combinations; while rifabutin is used as a comparator, no exposure-response or dose-response PD parameters for rifabutin are reported or derivable. |
| popPK | Wei_2024 | irrelevant | 0 | 0 | The paper is a clinical trial protocol for rivaroxaban and does not report pharmacokinetic parameters for rifabutin. |
| PD | Wei_2024 | not_relevant | 0 | 0 | The paper is a clinical trial protocol for rivaroxaban and does not report any pharmacodynamic or exposure-response data for rifabutin. |
| popPK | Yan_2026 | irrelevant | 0 | 0 | The study focuses on the PBPK modeling of rilzabrutinib, and rifabutin is only mentioned as a CYP3A4 inducer for drug-drug interaction simulations, not as the subject drug for PK parameter extraction. |
| PD | Yan_2026 | not_relevant | 0 | 0 | The paper focuses on the PBPK modeling of rilzabrutinib; rifabutin is only mentioned as a CYP3A4 inducer in DDI simulations, and no pharmacodynamic or exposure-response parameters for rifabutin itself are reported. |
| PGx | Yee_2021 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (CYP3A4 induction) affecting doravirine PK, but does not report any pharmacogenomic effects (gene variants) on rifabutin or doravirine PK/PD parameters. |
| PGx | von_1995 | not_relevant | 0 | 0 | The paper discusses macrolide drug interactions and mentions rifabutin only as a drug with rare/dubious interactions, without reporting any pharmacogenomic effects on its PK or PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brifabutin%5D&amp;body=Drug%3A%20rifabutin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rifabutin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 09:24 UTC</sub>
