<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A03C&quot;,&quot;href&quot;:&quot;atc/A03C.md&quot;},{&quot;label&quot;:&quot;methylscopolamine and psycholeptics&quot;}]"></div>

# methylscopolamine and psycholeptics

- **generic name:** methylscopolamine and psycholeptics
- **ATC codes:** `A03CB01`
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## About

The combination of methylscopolamine and psycholeptics is a medicinal product used to treat functional gastrointestinal disorders, specifically as an antispasmodic. Information regarding its current clinical usage, withdrawal status, or regulatory authorization is not provided.

<small>⚠️ **Unverified** — written by `qwen3.8-27b` from general knowledge (no Wikidata entry found) and the WHO ATC classification; not checked by a person.</small>

## Combination simulation

_Not composed from its components' models:_

- component resolution partial: psycholeptics

<sub>A combination is simulated only from reviewed or needs-review models of every component, on one route, with no pharmacokinetic interaction recorded between them.</sub>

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
| 2026-11-20 10:49 | 7:27 | 0/0/0 | 0/0/0 | 0/0/0 | 188,309/13,196 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 20 matched, 53 returned
- **screened:** 3  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kentala_1991.pdf` | Kentala E et al., Pharmacokinetics and clinical response…, European journal of anaesth… (1991) | popPK | 10 |  | [1874209](https://pubmed.ncbi.nlm.nih.gov/1874209) | The study reports quantitative pharmacokinetic parameters (Cmax, Tmax, t1/2) for hyoscine (methylscopolamine) in human patients undergoing surgery. |
| `Stankovic_2019.pdf` | Stankovic AS et al., Intranasal Scopolamine for Motion Sickn…, Aerospace medicine and huma… (2019) | popPK | 9 | [10.3357/AMHP.5456.2019](https://doi.org/10.3357/AMHP.5456.2019) | [31666152](https://pubmed.ncbi.nlm.nih.gov/31666152) | The study reports pharmacokinetic data (specifically Tmax) for intranasal scopolamine (methylscopolamine) in humans, but other quantitative parameters like clearance or volume of distribution are not explicitly listed in the text evidence provided. |

<sub>queue written 2026-11-20 10:49 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmmed_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and in-silico pharmacokinetics of schaftoside, not the quantitative disposition parameters of methylscopolamine or psycholeptics. |
| popPK | Ali-Melkkilä_1993 | irrelevant | 1 | 1 | The paper is a review of atropine, glycopyrrolate, and scopolamine, not methylscopolamine or psycholeptics, and lacks specific numeric parameter values for the target drug. |
| popPK | Ali_2023 | irrelevant | 0 | 0 | The paper describes a bioanalytical method for hyoscine N-butyl bromide and ketoprofen, not a pharmacokinetic study reporting quantitative disposition parameters for methylscopolamine. |
| popPK | Antor_2014 | irrelevant | 0 | 0 | The paper is a review of transdermal scopolamine for PONV and does not report any quantitative pharmacokinetic parameters for the subject drug. |
| popPK | Berner_1994 | irrelevant | 0 | 0 | The paper is a review of transdermal delivery systems for various drugs (including scopolamine), but it does not focus on methylscopolamine as the primary subject and contains no specific quantitative PK parameter values for methylscopolamine. |
| popPK | Bhuia_2023 | irrelevant | 0 | 0 | The study focuses on the antiemetic properties of phytol and uses methylscopolamine (hyoscine) only as a reference control, without reporting specific pharmacokinetic parameters for methylscopolamine. |
| popPK | Blumenfeld_2024 | irrelevant | 0 | 0 | The paper is a general review of antidepressants and membrane pharmacology, does not focus on methylscopolamine_and_psycholeptics as a subject drug, and provides no specific quantitative PK parameters for the target drug. |
| popPK | Cornelissen_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of atropine and scopolamine, not methylscopolamine (hyoscine methylbromide). |
| popPK | Danish_2022 | irrelevant | 0 | 0 | The study focuses on cerium oxide nanoparticles in a rat model of Alzheimer's disease and contains no pharmacokinetic parameters or data for methylscopolamine or psycholeptics. |
| popPK | El-Ganainy_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of galantamine, not methylscopolamine or psycholeptics. |
| popPK | Ensing_1988 | irrelevant | 0 | 0 | The paper studies scopolamine, not methylscopolamine, and does not report PK parameters for the subject drug. |
| popPK | Ensing_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of oxitropium bromide, using 3H-N-methylscopolamine only as a radioligand in the assay, not as the subject drug. |
| popPK | Ghosh_2025 | irrelevant | 0 | 0 | The study focuses on the antiemetic efficacy and in silico receptor binding of nerolidol, with no quantitative pharmacokinetic parameters reported for methylscopolamine/hyoscine. |
| popPK | Greven_1995 | irrelevant | 0 | 0 | The study investigates the renal pharmacodynamics of cicletanine using methylscopolamine as a mechanistic probe (muscarinic antagonist) in rats, without reporting any pharmacokinetic parameters for methylscopolamine. |
| popPK | Hasan_2024 | irrelevant | 0 | 0 | The study focuses on the antiemetic activity and computational pharmacokinetics of abietic acid, not the disposition parameters of methylscopolamine. |
| popPK | Hase_1988 | irrelevant | 0 | 0 | Methylscopolamine is used only as an anticholinergic agent to induce dry mouth, not as the subject of pharmacokinetic analysis. |
| popPK | James_2022 | irrelevant | 0 | 0 | The paper is a review of treatments for sialorrhea in MND and does not contain pharmacokinetic parameter data for methylscopolamine or psycholeptics. |
| popPK | Joosen_2013 | irrelevant | 0 | 0 | The paper is a review on VX poisoning and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for methylscopolamine or the specific drug class defined. |
| popPK | Kanto_1989 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for scopolamine, which is a different drug from the subject methylscopolamine_and_psycholeptics. |
| popPK | Keam_2004 | irrelevant | 0 | 0 | The paper is a review of tiotropium bromide pharmacokinetics and clinical efficacy, not methylscopolamine. |
| popPK | Lewis_1997 | irrelevant | 0 | 0 | The paper is a review of tramadol, not methylscopolamine, and contains no quantitative PK parameters for the target drug. |
| popPK | Li_2020 | irrelevant | 0 | 0 | The paper focuses on the discovery and biological evaluation of a novel butyrylcholinesterase inhibitor (8012-9656) for Alzheimer's disease, and does not report pharmacokinetic parameters for methylscopolamine or psycholeptics. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper focuses on the antioxidant properties of walnut peptides, using scopolamine only as a toxic agent to induce oxidative stress in cell culture, not as a subject for pharmacokinetic analysis. |
| popPK | Meyer_2022 | irrelevant | 0 | 0 | The paper investigates transporter kinetics in vitro/animal, and methylscopolamine (butylscopolamine) is only mentioned as a probe substrate, not the subject of a PK study. |
| popPK | Miyauchi_1981 | irrelevant | 0 | 0 | The study focuses on methamphetamine pharmacokinetics and behavioral effects, not methylscopolamine_and_psycholeptics as the subject drug. |
| popPK | Morris_2018 | irrelevant | 0 | 0 | The study investigates butylscopolamine (a metabolite/analogue) in dogs, not the subject drug methylscopolamine_and_psycholeptics, and does not report quantitative PK parameters for the target compound. |
| popPK | Nachum_2006 | irrelevant | 0 | 0 | The paper discusses scopolamine (and psycholeptics like meclizine/promethazine) for motion sickness, which is a different drug from methylscopolamine (hyoscine) and does not report quantitative PK parameters (CL, V, ka) for the target subject. |
| popPK | Nile_2019 | irrelevant | 0 | 0 | The paper focuses on the antimicrobial and immunomodulatory effects of pilocarpine and scopolamine on Candida albicans in a Galleria mellonella model, containing no pharmacokinetic data for methylscopolamine or psycholeptics. |
| popPK | Pavia_1971 | irrelevant | 0 | 0 | no_text gate: only 67 chars of text extracted (&lt; 400) |
| popPK | Pavia_1983 | irrelevant | 0 | 0 | The paper is a review of studies on mucociliary clearance and does not report pharmacokinetic parameters for methylscopolamine. |
| popPK | Pavy-Le_1997 | irrelevant | 0 | 0 | The paper is a review chapter on pharmacology in space that mentions scopolamine (a related anticholinergic, not methylscopolamine) qualitatively without providing quantitative PK parameters or models for the subject drug. |
| popPK | Pensado_2022 | irrelevant | 0 | 0 | no_text gate: only 91 chars of text extracted (&lt; 400) |
| popPK | Pihlajamäki_1986 | irrelevant | 2 | 2 | The study reports pharmacokinetics for scopolamine (hyoscine), whereas the target drug is methylscopolamine (hyoscine butylbromide), a distinct chemical entity with different absorption properties (oral/bioavailability). |
| popPK | Putcha_1989 | irrelevant | 0 | 0 | The paper studies scopolamine, not methylscopolamine or psycholeptics. |
| popPK | Rahman_2025 | irrelevant | 0 | 0 | The study focuses on the anti-emetic effects and molecular docking of D-pinitol in chicks, not on the pharmacokinetics of methylscopolamine or psycholeptics. |
| popPK | Renner_2005 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of scopolamine (hyoscine), not methylscopolamine. |
| popPK | Ridout_1988 | irrelevant | 0 | 0 | The paper is a general review of transdermal pharmacokinetics and does not report specific quantitative PK parameters for methylscopolamine or psycholeptics. |
| popPK | Ruan_2024 | irrelevant | 0 | 0 | The study focuses on huperzine A delivery and scopolamine is used as a tool compound to induce memory deficits, not as the subject drug for PK parameter quantification. |
| popPK | Rupreht_1990 | irrelevant | 0 | 0 | The paper is a review of the clinical syndrome and differential diagnosis, containing no quantitative pharmacokinetic parameters for methylscopolamine or psycholeptics. |
| popPK | Sałat_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a novel GABA transporter inhibitor (DDPM-2571), not methylscopolamine or psycholeptics. |
| popPK | Sethy_1990 | irrelevant | 0 | 0 | The study focuses on muscarinic cholinergic drugs (oxotremorine, arecoline, etc.) in mice, and while methylscopolamine is mentioned as a comparator, no specific quantitative PK parameters (CL, V, t1/2) are reported for it. |
| popPK | Singh-Franco_2005 | irrelevant | 0 | 0 | The paper is a review of trospium chloride, not methylscopolamine, and does not report PK parameters for the target drug. |
| popPK | Stankovic_2019 | relevant | 9 | 4 | The study reports pharmacokinetic data (specifically Tmax) for intranasal scopolamine (methylscopolamine) in humans, but other quantitative parameters like clearance or volume of distribution are not explicitly listed in the text evidence provided. |
| popPK | Thawabteh_2025 | irrelevant | 0 | 0 | The paper is a review of Datura alkaloids (atropine, hyoscyamine, scopolamine) and does not contain quantitative pharmacokinetic parameters for the specific subject drug "methylscopolamine_and_psycholeptics". |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and activity of a novel scopolamine analogue (S-3a) as an antidepressant, not the specific drug 'methylscopolamine_and_psycholeptics' or its population PK parameters. |
| popPK | Xia_2024 | irrelevant | 0 | 0 | The paper is a review of anisodamine (scopolamine), not methylscopolamine, and contains no original quantitative data. |
| popPK | Xin-Guo_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of DMNG-3, a novel acetylcholinesterase inhibitor, using scopolamine only as a tool drug to induce memory impairment, not as the subject of the PK analysis. |
| popPK | Yamada_2021 | irrelevant | 0 | 0 | The study investigates the receptor binding and pharmacokinetics of mirabegron (a beta-3 agonist), using scopolamine only as a radioligand tool, rather than providing disposition parameters for scopolamine. |
| popPK | Yanagawa_2001 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the antibiotic AS-924, using scopolamine butylbromide only as a pretreatment agent to assess drug-drug interactions, not as the subject drug. |
| popPK | Zhong_2025 | irrelevant | 0 | 0 | The paper focuses on melatonin-isatin hybrids for Alzheimer's disease and uses scopolamine only as a model inducer, with no PK data for methylscopolamine or psycholeptics. |
| popPK | de_1982 | irrelevant | 0 | 0 | The paper is a review of rectal drug administration and does not report specific pharmacokinetic parameters for methylscopolamine or psycholeptics. |
| popPK | de_1985 | irrelevant | 1 | 0 | The paper discusses scopolamine in the context of ethnobotanical ritual snuff, but does not report quantitative pharmacokinetic parameters (CL, V, ka) for scopolamine or methylscopolamine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmethylscopolamine_and_psycholeptics%5D&amp;body=Drug%3A%20methylscopolamine_and_psycholeptics%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_methylscopolamine_and_psycholeptics%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
